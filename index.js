const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Simple Test Route (This runs instantly to keep the server alive!)
app.get('/', (req, res) => {
  res.send('Shadows.Fit Gym Backend is Live! 🏋️');
});

// Safe Database Connection
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.log('⚠️ WARNING: MONGO_URI environment variable is missing completely!');
} else {
  console.log('⏳ Attempting to connect to MongoDB Atlas...');
  mongoose.connect(mongoURI)
    .then(() => console.log('✅ Connected to MongoDB Atlas successfully!'))
    .catch((err) => console.log('❌ MongoDB Connection Error Details:', err.message));
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is officially up and flying on port ${PORT}`);
});