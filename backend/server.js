
const http = require('http')


const PORT = 2000
const server = http.createServer((req, res) => {
const { url, method } = req;
console.log(`Received ${method} request for: ${url}`)
 
if (url === '/' && method === 'Get'){
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Welcome to the Home page')
} else if(url === '/contact' && method === 'Get'){
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Welcome To Contact Us Page');
}else if (url === '/about' && method === 'Get'){
     res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Welcome To About Us page');
}else{
    res.writeHead(404, {'Content-Type': 'text/plain'});
    res.end('404 - Page Not Found')
}
 if (method === 'POST'){
    let body = '';

    req.on('data', chunk => {
     body += chunk.toString();
    } )
    
    req.on('end', () =>{
    if(url === '/'){
     res.writeHead(200, {"content-type": 'text/plain'});
     res.end(`Post to Home Page received: ${body}`);
    } else if (url === '/contact'){
        res.writeHead(200, {'content-type': 'text/plain'})
        res.end(`Post to Contact us page received: 'text/plain`)
    } else if (url === '/about'){
        res.writeHead(200, {"content-type": 'text/plain'})
        res.end(`Post to about-us page received. ${body}`)
    }else{
       res.writeHead(404, {'content-type': 'text/plain'})
       res.end('404 - Page Not Found') 
    }
    } )

 } else{
    res.writeHead(405, {'content-type': 'text/plain'})
    res.end(`${method} Method not allowed`)
 }

});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
});