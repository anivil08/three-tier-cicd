const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/api/health' || req.url === '/health') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify({
            status: 'healthy',
            service: 'backend'
        }));
    }

    res.writeHead(200, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
        message: 'Backend API is running'
    }));
});

server.listen(port, '0.0.0.0', () => {
    console.log(`Backend listening on port ${port}`);
});
