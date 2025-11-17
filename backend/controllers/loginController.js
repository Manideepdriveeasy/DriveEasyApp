import connection from '../../database/connection.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const handleLogin = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  // Fetch user by email, then compare hashed password
  const query = 'SELECT * FROM users WHERE email = ? LIMIT 1';
  connection.query(query, [email], async (err, results) => {
    if (err) {
      console.error('Error querying user:', err);
      return res.status(500).json({ message: 'Internal server error.' });
    }

    if (results.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // Do not return password hash
    const { password: _pw, ...userSafe } = user;

    // Sign and return a JWT token
    const token = jwt.sign({ id: userSafe.id, email: userSafe.email }, process.env.JWT_SECRET || 'dev_secret', {
      expiresIn: '7d',
    });

    res.status(200).json({ message: 'Login successful.', token, user: userSafe });
  });
};