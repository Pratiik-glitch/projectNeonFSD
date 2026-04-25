const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const memberRoutes = require('./routes/memberRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
  try {
    // Try to connect to a local MongoDB instance
    await mongoose.connect('mongodb://localhost:27017/teamred', {
      serverSelectionTimeoutMS: 2000 // Give it 2 seconds to fail
    });
    console.log('✅ MongoDB connected (Local Instance)');
  } catch (err) {
    console.log('⚠️ Local MongoDB not found. Starting In-Memory database...');
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected (In-Memory Instance for Dev)');
  }
};

connectDB();

// Routes
app.use('/members', memberRoutes);
app.use('/api/members', memberRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Team Red API is running 🚀' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
