import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;
var validpass ="false";

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Serve homepage
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Password check middleware
function password(req, res, next) {
  if (req.body.password === "ILoveProgramming") {
    validpass = "true";
    next();
  } else {
    res.sendFile(__dirname + "/public/index.html");
  }
}
app.use(password);

// Protected route (POST)
app.post("/check", (req, res) => {
  if (validpass === "true") {
    res.sendFile(__dirname + "/public/secret.html");
  } else {
    res.sendFile(__dirname + "/public/index.html");
  }
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
