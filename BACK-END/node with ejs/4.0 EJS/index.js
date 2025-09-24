import express from "express";

const app = express();
const port = 3000;

app.get("/", (req,res) => {
    const today = new Date();
    const day = today.getDay();

    let type = "the weekday";
    let adv = "stay focused and keep pushing forward!";

    if (day === 0 || day === 6) {
        type = "the weekend";
        adv = "take some time to relax and recharge!";
    }

    console.log(day);
    res.render("index.ejs", {
        dayType: type,
        advice: adv
    })
})

app.listen(port , () => {
    console.log(`Server is running on http://localhost:${port}`);
})