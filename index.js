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
        
});