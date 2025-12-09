const mongoose = require('mongoose');

const SlotSchema = new mongoose.Schema({
  slotNumber: { type: Number, required: true, unique: true },
  status: { 
    type: String, 
    enum: ['free', 'resident-occupied', 'visitor-occupied'], 
    default: 'free' 
  },
  // Tracks who last updated the slot (Guard or Resident)
  updatedBy: { type: String, enum: ['resident', 'guard'], default: null }
});

module.exports = mongoose.model('Slot', SlotSchema);