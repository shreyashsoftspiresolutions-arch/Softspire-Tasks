const User =
require("../models/userModel");

const bcrypt = require("bcrypt");
const db = require("../config/db");

const register = async (req, res) => {

    const { fullname, email, password } = req.body;

    try {

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const sql =
            "INSERT INTO users(fullname,email,password) VALUES(?,?,?)";

        db.query(
            sql,
            [fullname, email, hashedPassword],
            (err, result) => {

                if (err) {

                    return res.status(500).json({
                        message: "Registration Failed"
                    });

                }

                res.json({
                    message: "User Registered Successfully"
                });

            }
        );

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

};

const login = async (req, res) => {

    const { email, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE email = ?";

    db.query(
        sql,
        [email],
        async (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            if (result.length === 0) {

                return res.status(404).json({
                    message: "User Not Found"
                });

            }

            const isMatch =
                await bcrypt.compare(
                    password,
                    result[0].password
                );

            if (!isMatch) {

                return res.status(401).json({
                    message: "Incorrect Password"
                });

            }

            res.json({
                message: "Login Successful"
            });

        }
    );

};

module.exports = {
    register,
    login
};