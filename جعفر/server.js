const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
});
server.listen(3002, '127.0.0.1', () => console.log('Listening on 127.0.0.1:3002'));
