

const express = require('express');
const app = express();
const port = 3000;


// Middleware to parse JSON bodies
app.use(express.json());


// GET Endpoint
// Returns a simple welcome message

app.get('/api/greet', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello! This is GET endpoint."
    });
});

// POST Endpoint
// Receives data and returns it back with a timestamp

app.post('/api/data', (req, res) => {
    const userData = req.body;

    if (!userData.name) {
        return res.status(400).json({
            success: false,
            message: "Please provide a name in the request body."
        });
    }

    res.status(201).json({
        success: true,
        received: userData,
        timestamp: new Date().toISOString()
    });
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});