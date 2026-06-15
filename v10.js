const http = require('http');

const age = 10;

const server = http.createServer((req,res)=>{
    res.setHeader("Content-Type","text/html");
    res.write("<h2>Hello Bhavesh</h2>");
    res.write(`${age}`);
    res.end();
    // process.exit();
});

server.listen(4800);

// How to exit the request ? ans : using the res.end()
// TO end the entire process use the process.exit()