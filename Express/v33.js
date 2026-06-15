// Built in middlewares in express JS

import express from "express";
const app = express();

app.use(express.urlencoded({extended:false})); //express.urlencoded({extended:false}) is the built in middleware that helps to get the body of the request.

app.get("/", (req,res)=>{
    res.send("<h1>Home Page</h1>");
});

app.get("/login", (req,res)=>{
    res.send(`
        
    <form action="/submit" method="post">
        <input type="email" name="email" id="email">
        <input type="password" name="password" id="password">
        <input type="submit" value="Submit">
    </form>


        `);
});

app.post("/submit", (req,res)=>{
    console.log(req.body);
    res.send("<h1>Admin Page</h1>");
});

app.listen(3300);
