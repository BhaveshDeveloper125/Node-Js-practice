// Render the html file and making the 404 page

import express from "express";
import path from "path"
const app = express();


const dir = path.resolve("view");

app.get("/",(req,res)=>{
    res.sendFile(dir+"/home.html");
});

app.get("/login",(req,res)=>{
    res.sendFile(dir+"/login.html");
});

app.get("/about",(req,res)=>{
    res.sendFile(dir+"/about.html");
});

app.post("/submit",(req,res)=>{
    res.sendFile(dir+"/submit.html");
});

app.use((req,res)=>{
    res.status(404).sendFile(dir+"/404.html");
});

app.listen(2800);