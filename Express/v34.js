// External Middleware : we install the external middleware through npm packages.
// In this example we used the morgan packahe (npm in morgan) that prints the request data of the request in the console

import express from "express";
import morgan from "morgan";
const app = express();

app.use(morgan('dev'));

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

app.listen(3400);