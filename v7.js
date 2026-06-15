// Create the server
const http = require('http');
http.createServer((req,res)=>{
    res.end("Hello API consumers0...");
}).listen(8000);


// We can create the multiple server in a sible file like this 
const http1 = require('http');
http.createServer((req,res)=>{
    res.end("Hello API consumers1...");
}).listen(2000);

const http3 = require('http');
http.createServer((req,res)=>{
    res.end("Hello API consumer2...");
}).listen(3000);