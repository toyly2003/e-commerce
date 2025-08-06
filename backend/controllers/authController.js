const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
require("dotenv").config();

const SALT_ROUNDS = 10;

const findUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT id, username, email, password, role, created_at FROM users WHERE email = $1 LIMIT 1`,
    [email]
  );
  return result.rows[0];
};

const createUser = async ({ username, email, password, role }) => {
  const result = await pool.query(
    `INSERT INTO users (username, email, password, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, username, email, role, created_at`,
    [username, email, password, role]
  );
  return result.rows[0];
};

const validateRegisterData = (email, password, role) => {
  if (!email || !email.includes("@") || email.length < 8) {
    return "Email must be valid and at least 8 characters long.";
  }
  if (!password || password.length < 4) {
    return "Password must be at least 4 characters long.";
  }
  if (role && !["user", "admin"].includes(role)) {
    return "Role must be either 'user' or 'admin'.";
  }
  return null;
};

const register = async (req, res) => {
  try {
    const { username, email, password, role = "user" } = req.body;

    const validationError = validateRegisterData(email, password, role);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }
    if (role === "admin") {
      const adminExists = await pool.query(
        `SELECT 1 FROM users WHERE role = 'admin' LIMIT 1`
      );
      if (adminExists.rowCount > 0) {
        return res.status(403).json({ error: "Only one admin is allowed." });
      }
    }
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ error: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await createUser({
      username,
      email,
      password: hashedPassword,
      role,
    });
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      token,
      user: newUser,
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ error: "Server error during registration." });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error during login." });
  }
};

module.exports = {
  register,
  login,
};
