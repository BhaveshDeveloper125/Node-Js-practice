// Error handling middleware : error handling middleware are used to handle the error of the routes

import express from "express";
const app = express();


app.get("/", (req,res)=>{
    res.send("<h1>Home Page</h1>");
});

app.get("/login", (req,res)=>{
    res.send_writing_wrong_code_to_get_error_on_purpose(`
        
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


function ErrorHandling(err,req,res,next){
    res.status(err.status || 500).send("Try after some time");
}

app.use(ErrorHandling);

app.listen(3500);