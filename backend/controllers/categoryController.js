const pool = require("../config/db");

const CategoryController = {
  async getAll(req, res) {
    try {
      const result = await pool.query(
        "SELECT * FROM categories ORDER BY id ASC"
      );
      res.json(result.rows);
    } catch (err) {
      console.error("Get categories error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },


  async create(req, res) {
    const { name } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "Category name is required" });
    }

    try {
      const result = await pool.query(
        "INSERT INTO categories (name) VALUES ($1) RETURNING *",
        [name.trim()]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error("Create category error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },

  async update(req, res) {
    const { id } = req.params;
    const { name } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "Category name is required" });
    }

    try {
      const result = await pool.query(
        "UPDATE categories SET name = $1 WHERE id = $2 RETURNING *",
        [name.trim(), id]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Category not found" });
      }

      res.json({ message: "Category updated", category: result.rows[0] });
    } catch (err) {
      console.error("Update category error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },

  async delete(req, res) {
    const { id } = req.params;
    try {
      const result = await pool.query(
        "DELETE FROM categories WHERE id = $1 RETURNING *",
        [id]
      );
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Category not found" });
      }

      res.json({ message: "Category deleted" });
    } catch (err) {
      console.error("Delete category error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },
};

module.exports = CategoryController;
