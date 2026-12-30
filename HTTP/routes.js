// Experiment 5: routes that handle GET, POST, PUT and DELETE
const http = require('http');

const PORT = 3006;
let data = 'Hello World';

const server = http.createServer((req, res) => {
  console.log(`Request received: ${req.method} ${req.url}`);
  res.setHeader('Content-Type', 'text/plain');

  if (req.url !== '/data') {
    res.statusCode = 404;
    return res.end('Route not found');
  }

  if (req.method === 'GET') {
    res.end(data);
  } else if (req.method === 'POST' || req.method === 'PUT') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      data = body;
      res.statusCode = req.method === 'POST' ? 201 : 200;
      res.end(`Data ${req.method === 'POST' ? 'created' : 'updated'}: ${data}`);
    });
  } else if (req.method === 'DELETE') {
    data = '';
    res.end('Data deleted');
  } else {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    res.end('Method not allowed');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/data`);
});
