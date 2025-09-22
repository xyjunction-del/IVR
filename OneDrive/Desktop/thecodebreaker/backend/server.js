// backend/server.js
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { PORT } = require('./config/config');

// Initialize App
const app = express();

// Connect to Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/buildings', require('./routes/buildings'));
app.use('/api/route', require('./routes/routes'));

app.get('/', (req, res) => {
  res.send('Smart College Navigator API is running...');
});

app.listen(PORT, () => console.log(`Backend server started on port ${PORT}`));