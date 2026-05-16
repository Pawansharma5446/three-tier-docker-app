const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());

const db = mysql.createConnection({
    host: "mysql",
    user: "root",
    password: "root",
    database: "mydb"
});

app.get("/api", (req, res) => {

    db.query("SELECT message FROM test LIMIT 1", (err, result) => {

        if(err){
            return res.json({
                error: err
            });
        }

        res.json({
            message: result[0].message
        });

    });

});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});