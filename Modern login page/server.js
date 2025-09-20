const express = require("express");
const mysql = require("mysql");

const app = express();

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "my_website_db"
});

db.connect(err => {
    if (err) throw err;
    console.log("Connected to MySQL!");
});

app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));
