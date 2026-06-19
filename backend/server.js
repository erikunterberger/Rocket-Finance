const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');

const app = express();

app.use(cors());            // allow the React app to call this server
app.use(express.json());    // let the server read JSON request bodies

// Group routes under clear URL prefixes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);

// A simple route to confirm the server is alive
app.get('/', (req, res) => {
  res.send('Finance Dashboard API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));