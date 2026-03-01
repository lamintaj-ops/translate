const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint to proxy webhook requests (optional - for CORS handling)
app.post('/api/webhook', async (req, res) => {
    try {
        const webhookUrl = 'https://saschag.app.n8n.cloud/webhook/VIDEO_TRANSLATION_CONFIG_India';
        const payload = req.body;

        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        console.error('Webhook Error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║  Video Translation Web Server              ║
║  Server running on: http://localhost:${PORT}     ║
║  Webhook: VIDEO_TRANSLATION_CONFIG_India  ║
╚════════════════════════════════════════════╝
    `);
});
