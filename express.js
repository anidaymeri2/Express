const express = require("express");
const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true}));

app.get("/", (req,res)=>{
    res.render("pages/home.ejs", {title: "Home Page"})
})

app.get("/login", (req,res)=>{
    res.render("pages/login.ejs", {title: "Login Page", message: null}) 
})

app.post("/login", (req,res)=>{
    
    console.log(req.body);
    const{login, password} = req.body;

    if(login==="bill" && password==="12345"){

        res.render("pages/login.ejs", {title: "Login", message: "Hello " + login});
    }else{
        res.render("pages/login.ejs", {title: "Login Page", message: "Wrong password or login"});
    }
})

app.listen(PORT, ()=>{

    console.log(`App is running on port 3000`)
})