const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
        "INSERT INTO users(username,email,password) VALUES(?,?,?)";

    db.query(
        sql,
        [username, email, hashedPassword],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User Registered Successfully"
            });
        }
    );
});

router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.json({
                    message: "User Not Found"
                });
            }

            const validPassword =
                await bcrypt.compare(
                    password,
                    result[0].password
                );

            if (!validPassword) {
                return res.json({
                    message: "Invalid Password"
                });
            }

            const token = jwt.sign(
                { id: result[0].id },
                "secretkey"
            );

            res.json({
                message: "Login Successful",
                token
            });
        }
    );
});

module.exports = router;