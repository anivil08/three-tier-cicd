const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {

    if (req.url === '/health') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify({
            status: 'healthy'
        }));
    }

    const file = path.join(__dirname, 'src', 'index.html');

    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(fs.readFileSync(file));
});

server.listen(port, '0.0.0.0', () => {
    console.log(`Frontend listening on port ${port}`);
});
