const http = require('http');
const https = require('https');

const server = http.createServer((req, res) => {
  const url = req.url.slice(1);
  const proxyReq = https.request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, (proxyRes) => {
    let data = '';
    proxyRes.on('data', chunk => data += chunk);
    proxyRes.on('end', () => {
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(data);
    });
  });
  req.on('data', chunk => proxyReq.write(chunk));
  req.on('end', () => proxyReq.end());
});

server.listen(3000, () => {
  console.log('Proxy running on port 3000');
});
