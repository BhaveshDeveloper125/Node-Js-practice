// This is the vanilla JS syntax : require('express') 
// This is es6 syntax : import express from 'express'

// To use the es6 syntax change the type in package.json to module else es6 syntax is not supported.

import express from 'express'
import home from './pages/home.js';
import about from './pages/about.js';
const app = express();

app.get("",(req,res)=>{
    res.send(home());
});

app.get("/about",(req,res)=>{
    res.send(about());
});

app.listen(2600);