require('dotenv').config();
const express = require('express');
const cors = require('cors');
const triggerRoute = require('./routes/trigger');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', triggerRoute);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Platform backend listening on port ${PORT}`);
    console.log('On-demand mode: stats are fetched when users are active.');
});
