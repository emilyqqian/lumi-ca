const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// This is your first real "API Endpoint"
app.get('/test', (req, res) => {
    res.json({ message: "Lumi Backend is Online!" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});