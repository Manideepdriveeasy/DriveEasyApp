import connection from "../../database/connection.js";
import bcrypt from "bcrypt";
import validator from "validator";
import jwt from 'jsonwebtoken';

export const handleSignup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    // 1. Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // 2. Validate email
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    // 3. Check for existing email
    const checkQuery = "SELECT email FROM users WHERE email = ?";
    connection.query(checkQuery, [email], async (checkErr, checkResult) => {
      if (checkErr) {
        console.error("Error checking user:", checkErr);
        return res.status(500).json({ message: "Internal server error." });
      }

      if (checkResult.length > 0) {
        return res.status(400).json({ message: "Email already registered." });
      }

      // 4. Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 5. Insert new user
      const insertQuery = `
        INSERT INTO users (first_name, last_name, email, password)
        VALUES (?, ?, ?, ?)
      `;

      connection.query(
        insertQuery,
        [firstName, lastName, email, hashedPassword],
        (err, results) => {
          if (err) {
            console.error("Error inserting user:", err);
            return res.status(500).json({ message: "Internal server error." });
          }

          // Build user object (exclude password)
          const user = {
            id: results.insertId,
            first_name: firstName,
            last_name: lastName,
            email,
          };

          // Sign a JWT token only
          const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'dev_secret', {
            expiresIn: '7d',
          });

          res.status(201).json({ message: "User registered successfully.", token, user });
        }
      );
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};
