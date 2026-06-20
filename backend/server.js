const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/she_can_foundation';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Submission Schema
const submissionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Submission Model
const Submission = mongoose.model('Submission', submissionSchema);

// API Routes
app.post('/api/submit', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Backend validation for empty/missing fields
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name field cannot be empty' });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ error: 'Email field cannot be empty' });
    }
    // Strict email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message field cannot be empty' });
    }

    // Save to Database
    const newSubmission = new Submission({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim()
    });

    await newSubmission.save();

    // Return 200 success response
    return res.status(200).json({
      success: true,
      message: 'Submission saved successfully',
      data: newSubmission
    });
  } catch (error) {
    console.error('Error handling submission:', error);
    return res.status(500).json({
      error: 'An internal server error occurred while saving submission'
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
