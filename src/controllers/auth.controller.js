const bcrypt = require("bcryptjs");
const pool = require("../db");
exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Please provide name, email and password" });
        }
        const existUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (existUser.rows.length > 0) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashePassword = await bcrypt.hash(password, 10);
        const result = pool.query("INSERT INTO users (name,email,password) VALUES ($1,$2,$3) RETURNING id", [name, email, hashePassword]);
        res.status(201).json({
            message: "User registered successfully",
            userId: (await result).rows[0].id
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Server error" });

    }

}