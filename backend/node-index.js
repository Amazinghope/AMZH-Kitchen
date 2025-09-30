const http = require('http')
const PORT = 5000;
app.get('/', (req, res)=>{
    res.send('Hello from backend')
});

app.listen(PORT, () =>{
    console.log(`Server running on http://localhost:${PORT}`)
})
