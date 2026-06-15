// Route Middleware : middleware that are applied on a specific routes are called route middleware

// Age check middleware

import express from "express";
const app = express();

function ageCheck(req,res,next) {
    (!req.query.age || req.query.age<18) ? res.send('You can not access this page') : next();
}


app.get("/", (req,res)=>{
    res.send("<h1>Home Page</h1>");
});

app.get("/login", (req,res)=>{
    res.send("<h1>Login Page</h1>");
});

app.get("/admin", ageCheck, (req,res)=>{
    res.send("<h1>Admin Page</h1>");
});

app.listen(3200);