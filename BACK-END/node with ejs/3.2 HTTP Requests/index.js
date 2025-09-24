import express from "express";
const app = express();
const port =3000;

app.get("/",(req,res) => {
    res.send("<h1><b>Hello World!<b></h1>");
});

app.get("/about", (req,res) => {
    res.send("<h1>About Me</h1><p>My name is angela</p>");
});

app.get("/contact", (req,res) => {
    res.send("<h1>Contact Me</h1><p>Ph no: +919019836719</p>");
});

app.listen( port, () =>{
    console.log(`server running at ${port}`);
});