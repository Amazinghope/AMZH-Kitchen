// const http = require('http');

// const server = http.createServer((req, res) => {
//   const { url, method } = req;

//   if (method === 'GET') {
//     if (url === '/') {
//       res.writeHead(200, { 'Content-Type': 'text/plain' });
//       res.end('Welcome to the Homepage!');
//     } else if (url === '/about') {
//       res.writeHead(200, { 'Content-Type': 'text/plain' });
//       res.end('About Us Page');
//     } else if (url === '/contact') {
//       res.writeHead(200, { 'Content-Type': 'text/plain' });
//       res.end('Contact Us at contact@example.com');
//     } else {
//       res.writeHead(404, { 'Content-Type': 'text/plain' });
//       res.end('404 - Page Not Found');
//     }
//   }

//   else if (method === 'POST') {
//     let body = '';

//     // Collect data from the request
//     req.on('data', chunk => {
//       body += chunk.toString();
//     });

//     // Once all data is received
//     req.on('end', () => {
//       if (url === '/') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end(`POST to Homepage received: ${body}`);
//       } else if (url === '/about') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end(`POST to About Us received: ${body}`);
//       } else if (url === '/contact') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end(`Message received at Contact: ${body}`);
//       } else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('404 - Page Not Found');
//       }
//     });
//   }

//   else {
//     res.writeHead(405, { 'Content-Type': 'text/plain' });
//     res.end(`${method} Method Not Allowed`);
//   }
// });

// // Start the server
// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
