const express = require('express');
const app = express();
const PORT = 7000;
const data = require('./data/data.json');

app.get('/api/test', (req, res) => {
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});