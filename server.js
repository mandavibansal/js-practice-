const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
res.render("index", { message: null });
});


app.post("/register", (req, res) => {
const { name, email, password, confirmpassword, gender } = req.body;

if (password !== confirmpassword) {
res.render("index", { message: "Enter correct password" });
} else {
res.send("User is logged in successfully");
}
});


app.listen(3000, () => {
console.log("Server running on port 3000");
});