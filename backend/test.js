// const http = require('http');

// const server = http.createServer((req, res) => {
//   const { url, method } = req;

//   console.log(`Received ${method} request for: ${url}`);

//   if (url === '/' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end('Welcome to the Homepage!');
//   } else if (url === '/about' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end('This is the About Us page.');
//   } else if (url === '/contact' && method === 'GET') {
//     res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end('Contact us at support@example.com');
//   } else {
//     res.writeHead(404, { 'Content-Type': 'text/plain' });
//     res.end('404 - Page Not Found');
//   }
// });

// server.listen(3000, () => {
//   console.log('Server running at http://localhost:3000/');
// });
