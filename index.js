const http = require('http');
const fs = require('fs');
const server = http.createServer((req , res) => {

    res.writeHead( 200 , {'Content-type' : 'text/html'});

    if (req.url === "/home" ) {
        fs.readFile("./home.html" , (err , data) =>{
            res.end(data);
        });
    }
});