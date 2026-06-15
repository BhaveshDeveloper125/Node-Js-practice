// Render html elements and forms in express js

import express from 'express'
import login from './pages/login.js';
const app = express();

app.get("/", (req,res)=>{
    res.send("<h1>Home Page</h1>");
});

app.get("/login", (req,res)=>{
    res.send(login());
});

app.post("/submit", (req,res)=>{
    res.send("<h1>Submit Page</h1>");
});

app.listen(2700);