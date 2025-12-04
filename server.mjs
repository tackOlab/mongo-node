// server.mjs
import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World! IEZAKI\n');
});

// starts a simple http server locally on port 3000
server.listen(3000, '133.36.41.118', () => {
  console.log('Listening on 133.36.41.118:3000');
});

// run with `node server.mjs`