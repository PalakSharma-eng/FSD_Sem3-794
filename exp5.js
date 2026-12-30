const express = require('express');
const app = express();

app.use(express.json());

// GET route
app.get('/user', (req, res) => {
    res.send("GET request received");
});

// POST route
app.post('/user', (req, res) => {
    res.send("POST request received");
});

// PUT route
app.put('/user', (req, res) => {
    res.send("PUT request received");
});

// DELETE route
app.delete('/user', (req, res) => {
    res.send("DELETE request received");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});