const http = require('http');
const fs = require('fs');
const server = http.createServer((req , res) => {

    res.writeHead( 200 , {'Content-type' : 'text/html'});

    if (req.url === "/home" ) {
        fs.readFile("./home.html" , (err , data) =>{
            res.end(data);
        });
    }
    else if (req.url === "/about") {
        fs.readFile("./about.html" , (err , data) =>{
             res.end(data);
        });
       
    }
    else if (req.url === "/contact") {
        fs.readFile("./contact.html" , (err , data)=>{
            res.end(data);
        });
    }
        else {
        res.statusCode = 404;
        res.end(`
            <h1>404 ERROR</h1>
            <h3>Go to homepage </h3>
            <a href ="/home">Home</a>
            `);
    }
});

server.listen(5000, ()=> {
    console.log("Server is running");
    
});
