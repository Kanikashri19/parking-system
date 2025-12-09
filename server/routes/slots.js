const express = require('express');
const router = express.Router();
const Slot = require('../models/Slot');
const { authMiddleware, residentOnly, guardOnly } = require('../middleware/authMiddleware');

// @route   GET /api/slots/free
// @desc    Get all free slots (For Visitors - No Login Required)
router.get('/free', async (req, res) => {
  try {
    const freeSlots = await Slot.find({ status: 'free' }).select('slotNumber status');
    res.json(freeSlots);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/slots/all
// @desc    Get ALL slots (For Guard Dashboard)
router.get('/all', authMiddleware, guardOnly, async (req, res) => {
  try {
    const slots = await Slot.find().sort({ slotNumber: 1 });
    res.json(slots);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/slots/toggle
// @desc    Resident toggles ONLY their assigned slot
router.post('/toggle', authMiddleware, residentOnly, async (req, res) => {
  try {
    // 1. Get the resident's assigned slot from their user profile (req.user)
    const userSlot = req.user.slotNumber;

    if (!userSlot) {
      return res.status(400).json({ msg: 'You do not have an assigned parking slot.' });
    }

    // 2. Find that specific slot in the DB
    let slot = await Slot.findOne({ slotNumber: userSlot });

    if (!slot) {
      // If slot doesn't exist yet, create it automatically
      slot = new Slot({ slotNumber: userSlot, status: 'free' });
    }

    // 3. Toggle Logic
    // If it's free -> mark as resident-occupied
    // If it's resident-occupied -> mark as free
    // If it's visitor-occupied -> Resident cannot overwrite (Safety)
    
    if (slot.status === 'visitor-occupied') {
      return res.status(400).json({ msg: 'Slot is currently occupied by a visitor. Contact Guard.' });
    }

    if (slot.status === 'free') {
      slot.status = 'resident-occupied';
    } else {
      slot.status = 'free';
    }

    slot.updatedBy = 'resident';
    await slot.save();

    res.json({ msg: `Slot ${userSlot} status changed to ${slot.status}`, slot });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/slots/update
// @desc    Guard updates ANY slot manually
router.post('/update', authMiddleware, guardOnly, async (req, res) => {
  const { slotNumber, status } = req.body;

  try {
    let slot = await Slot.findOne({ slotNumber });

    if (!slot) {
      // Create if doesn't exist
      slot = new Slot({ slotNumber });
    }

    slot.status = status;
    slot.updatedBy = 'guard';
    await slot.save();

    res.json({ msg: `Slot ${slotNumber} updated to ${status}`, slot });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;