// Small website for practice

const http = require('http');
const fs = require('fs');

http.createServer((req,res)=>{

    let header = fs.readFileSync('html/header.html','utf-8');

    let file = '/home';
    let footer = fs.readFileSync('html/Footer.html', 'utf-8');
    req.url != '/' ? file = req.url : '';

    if (req.url !== '/style.css') {
        fs.readFile('html/'+file+'.html', 'utf-8', (err, data)=>{
            if (err) {
                res.writeHead(500,{"content-type":"text/plain"});
                res.end("Internal server error");
                return false;
            }
    
            res.writeHead(500,{"content-type":"text/html"});
            res.write(header+""+data+""+footer);
            res.end();
        });
    }else if (req.url == '/style.css') {
        fs.readFile('html/style.css', 'utf-8', (err, data)=>{
            if (err) {
                res.writeHead(500,{"content-type":"text/css"});
                res.end("Css not found");
                return false;
            }
    
            res.end(data);
        });
    }

}).listen(2200);