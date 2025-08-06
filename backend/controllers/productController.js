const pool = require("../config/db");
const fs = require("fs");
const path = require("path");

const ProductController = {
  async create(req, res) {
    try {
      const {
        name,
        description = "",
        stock,
        price,
        category,
        rating = 0,
        is_bestseller = false,
      } = req.body;
  
      if (!name || !category || stock === undefined || isNaN(stock) || isNaN(price)) {
        return res.status(400).json({
          error: "Name, price, stock, and category are required and must be valid numbers",
        });
      }
  
      const parsedPrice = parseFloat(price);
      const parsedStock = parseInt(stock);
  
      if (parsedPrice <= 0 || parsedStock < 0) {
        return res.status(400).json({
          error: "Price must be positive and stock cannot be negative",
        });
      }
  
      const catRes = await pool.query(
        "SELECT id FROM categories WHERE LOWER(name) = LOWER($1)",
        [category.trim()]
      );
  
      if (catRes.rowCount === 0) {
        return res.status(400).json({ error: `Category "${category}" not found` });
      }
      const category_id = catRes.rows[0].id;
  
      const main_image = req.files?.main?.[0]
        ? `/uploads/${req.files.main[0].filename}`
        : null;
  
      const productRes = await pool.query(
        `INSERT INTO products
          (name, description, stock, price, category_id, main_image, rating, is_bestseller)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [
          name.trim(),
          description,
          parsedStock,
          parsedPrice,
          category_id,
          main_image,
          rating,
          is_bestseller,
        ]
      );
  
      const product = productRes.rows[0];
  
      const extraImages = req.files?.images || [];
      if (extraImages.length > 0) {
        const imagePromises = extraImages.map((file) => {
          const imgPath = `/uploads/${file.filename}`;
          return pool.query(
            "INSERT INTO images (product_id, img_path) VALUES ($1, $2)",
            [product.id, imgPath]
          );
        });
        await Promise.all(imagePromises);
      }
  
      const imagesRes = await pool.query(
        "SELECT img_path FROM images WHERE product_id = $1",
        [product.id]
      );
  
      product.images = imagesRes.rows.map((row) => row.img_path);
  
      res.status(201).json(product);
    } catch (err) {
      console.error("Create product with images error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },

  async getAll(req, res) {
    const { category, minPrice, maxPrice, name } = req.query;
    try {
      const conditions = [];
      const values = [];

      if (minPrice) {
        values.push(parseFloat(minPrice));
        conditions.push(`p.price >= $${values.length}`);
      }

      if (maxPrice) {
        values.push(parseFloat(maxPrice));
        conditions.push(`p.price <= $${values.length}`);
      }
      if (name) {
        values.push(`%${name}%`);
        conditions.push(`p.name ILIKE $${values.length}`);
      }
     
    if (category) {
      values.push(category);
      conditions.push(`p.category_id = $${values.length}`);
    }
      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

      const query = `
            SELECT 
              p.id AS product_id,
              p.name,
              p.description,
              p.price,
              p.stock,
              p.rating,
              p.is_bestseller,
              p.main_image,
              c.id AS category_id,
              i.img_path
            FROM products p
            JOIN categories c ON p.category_id = c.id
            LEFT JOIN images i ON p.id = i.product_id
            ${whereClause}
            ORDER BY p.id ASC
          `;

      const result = await pool.query(query, values);

      const productMap = new Map();

      result.rows.forEach((row) => {
        const id = row.product_id;
        if (!productMap.has(id)) {
          productMap.set(id, {
            id,
            name: row.name,
            description: row.description,
            price: row.price,
            stock: row.stock,
            rating: row.rating,
            is_bestseller: row.is_bestseller,
            main_image: row.main_image,
            category_id: row.category_id,
            images: [],
          });
        }
        if (row.img_path) {
          productMap.get(id).images.push(row.img_path);
        }
      });

      const products = Array.from(productMap.values());

      res.status(200).json(products);
    } catch (err) {
      console.error("Get products error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },
  async getBestSellers(req, res) {
    try {
      const query = `
        SELECT 
          p.id AS product_id,
          p.name,
          p.description,
          p.price,
          p.stock,
          p.rating,
          p.is_bestseller,
          p.main_image,
          c.name AS category,
          i.img_path
        FROM products p
        JOIN categories c ON p.category_id = c.id
        LEFT JOIN images i ON p.id = i.product_id
        WHERE p.is_bestseller = true
      `;

      const result = await pool.query(query);

      const productMap = new Map();
      result.rows.forEach((row) => {
        const id = row.product_id;
        if (!productMap.has(id)) {
          productMap.set(id, {
            id,
            name: row.name,
            description: row.description,
            price: row.price,
            stock: row.stock,
            rating: row.rating,
            is_bestseller: row.is_bestseller,
            category: row.category,
            main_image: row.main_image,
            images: [],
          });
        }
        if (row.img_path) {
          productMap.get(id).images.push(row.img_path);
        }
      });

      const products = Array.from(productMap.values());
      res.status(200).json(products);
    } catch (err) {
      console.error("Get best sellers error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },

  async getLowStock(req, res) {
    try {
      const query = `
        SELECT 
          p.id AS product_id,
          p.name,
          p.description,
          p.price,
          p.stock,
          p.rating,
          p.is_bestseller,
          p.main_image,
          c.name AS category,
          i.img_path
        FROM products p
        JOIN categories c ON p.category_id = c.id
        LEFT JOIN images i ON p.id = i.product_id
        WHERE p.stock < 10
      `;

      const result = await pool.query(query);

      const productMap = new Map();
      result.rows.forEach((row) => {
        const id = row.product_id;
        if (!productMap.has(id)) {
          productMap.set(id, {
            id,
            name: row.name,
            description: row.description,
            price: row.price,
            stock: row.stock,
            rating: row.rating,
            is_bestseller: row.is_bestseller,
            category: row.category,
            main_image: row.main_image,
            images: [],
          });
        }
        if (row.img_path) {
          productMap.get(id).images.push(row.img_path);
        }
      });

      const products = Array.from(productMap.values());
      res.status(200).json(products);
    } catch (err) {
      console.error("Get low stock products error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },

  async update(req, res) {
    const productId = req.params.id;
    const { name, description, price, category } = req.body;
    try {
      const productCheck = await pool.query(
        `SELECT * FROM products WHERE id = $1`,
        [productId]
      );
      if (productCheck.rowCount === 0) {
        return res.status(404).json({ error: "Product not found" });
      }

      let category_id = productCheck.rows[0].category_id;
      if (category) {
        const catRes = await pool.query(
          `SELECT id FROM categories WHERE LOWER(name) = LOWER($1)`,
          [category.trim()]
        );
        if (catRes.rowCount === 0) {
          return res
            .status(400)
            .json({ error: `Category "${category}" not found` });
        }
        category_id = catRes.rows[0].id;
      }

      const existing = productCheck.rows[0];
      const updatedName = name?.trim() || existing.name;
      const updatedDescription =
        description !== undefined ? description : existing.description;
      const updatedPrice = price !== undefined ? price : existing.price;

      const main_image = req.files?.main?.[0]
        ? `/uploads/${req.files.main[0].filename}`
        : existing.main_image;

      await pool.query(
        `UPDATE products
         SET name = $1, description = $2, price = $3, category_id = $4, main_image = $5
         WHERE id = $6`,
        [
          updatedName,
          updatedDescription,
          updatedPrice,
          category_id,
          main_image,
          productId,
        ]
      );

      const extraImages = req.files?.images || [];
      if (extraImages.length > 0) {
        const imageInsertions = extraImages.map((file) => {
          const imgPath = `/uploads/${file.filename}`;
          return pool.query(
            `INSERT INTO images (product_id, img_path) VALUES ($1, $2)`,
            [productId, imgPath]
          );
        });
        await Promise.all(imageInsertions);
      }

      const productRes = await pool.query(
        `SELECT p.*, c.name AS category_name
         FROM products p
         INNER JOIN categories c ON p.category_id = c.id
         WHERE p.id = $1`,
        [productId]
      );

      const imagesRes = await pool.query(
        `SELECT img_path FROM images WHERE product_id = $1`,
        [productId]
      );

      const updatedProduct = productRes.rows[0];
      updatedProduct.images = imagesRes.rows.map((row) => row.img_path);

      res.status(200).json(updatedProduct);
    } catch (err) {
      console.error("Update product error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },

  async delete(req, res) {
    const productId = req.params.id;
    try {
      const productCheck = await pool.query(
        `SELECT * FROM products WHERE id = $1`,
        [productId]
      );
      if (productCheck.rowCount === 0) {
        return res.status(404).json({ error: "Product not found" });
      }

      const product = productCheck.rows[0];
      const imageRes = await pool.query(
        `SELECT img_path FROM images WHERE product_id = $1`,
        [productId]
      );
      const allImagePaths = imageRes.rows.map((row) => row.img_path);

      if (product.main_image) {
        allImagePaths.push(product.main_image);
      }

      for (const imgPath of allImagePaths) {
        const filePath = path.join(__dirname, "..", imgPath);
        fs.unlink(filePath, (err) => {
          if (err) {
            console.warn("Image delete warning:", filePath, err.message);
          }
        });
      }

      await pool.query(`DELETE FROM images WHERE product_id = $1`, [productId]);
      await pool.query(`DELETE FROM products WHERE id = $1`, [productId]);

      res
        .status(200)
        .json({ message: "Product and related images deleted successfully" });
    } catch (err) {
      console.error("Delete product error:", err);
      res.status(500).json({ error: "Server error" });
    }
  },
};
module.exports = ProductController;
