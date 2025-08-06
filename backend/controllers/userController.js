const bcrypt = require("bcrypt");
const pool = require("../config/db");

const UserController = {
  async getAll(req, res) {
    try {
      const users = await pool.query(
        "SELECT id, username, email, role FROM users"
      );
      res.json(users.rows);
    } catch (error) {
      console.error("Failed to get users:", error);
      res.status(500).json({ error: "Internal server error." });
    }
  },

  async update(req, res) {
    const { id } = req.params;
    const { username, email, currentPassword, newPassword } = req.body;

    if (!username || !email) {
      return res
        .status(400)
        .json({ error: "Username and email are required." });
    }

    try {
      await pool.query(
        "UPDATE users SET username = $1, email = $2 WHERE id = $3",
        [username, email, id]
      );

      if (currentPassword && newPassword) {
        const result = await pool.query(
          "SELECT password FROM users WHERE id = $1",
          [id]
        );
        const user = result.rows[0];

        if (!user) {
          return res.status(404).json({ error: "User not found." });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
          return res.status(401).json({ error: "Incorrect current password." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await pool.query("UPDATE users SET password = $1 WHERE id = $2", [
          hashedPassword,
          id,
        ]);
      }

      const updatedUser = await pool.query(
        "SELECT id, username, email FROM users WHERE id = $1",
        [id]
      );

      res.json({
        message:
          "User profile updated" + (newPassword ? " with password." : "."),
        user: updatedUser.rows[0],
      });
    } catch (error) {
      console.error("User update failed:", error);
      res.status(500).json({ error: "Internal server error during update." });
    }
  },

  async delete(req, res) {
    const { id } = req.params;
    try {
      await pool.query("DELETE FROM users WHERE id = $1", [id]);
      res.json({ message: "User deleted" });
    } catch (error) {
      console.error("User delete failed:", error);
      res.status(500).json({ error: "Failed to delete user." });
    }
  },
};

module.exports = UserController;
