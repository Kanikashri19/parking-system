// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

// const app = express();

// // Middleware
// app.use(express.json()); // Allows us to send JSON data
// app.use(cors()); // Allows frontend to talk to backend

// // Database Connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log('✅ MongoDB Connected'))
//   .catch(err => console.error('❌ MongoDB Connection Error:', err));

// // Test Route
// app.get('/', (req, res) => {
//   res.send('Parking Management System API is Running');
// });

// // Start Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// // ... existing imports
// const authRoutes = require('./routes/auth'); // <--- ADD THIS

// // ... existing app.use(express.json())

// // Routes
// app.use('/api/auth', authRoutes); // <--- ADD THIS


require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 👇 NEW: Import the auth routes file we just created
const authRoutes = require('./routes/auth'); 
const slotRoutes = require('./routes/slots');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// 👇 NEW: Tell the server to use the auth routes for any URL starting with /api/auth
app.use('/api/auth', authRoutes);
app.use('/api/slots', slotRoutes);


// Test Route (You can keep this or delete it)
app.get('/', (req, res) => {
  res.send('Parking Management System API is Running');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));