const pool = require("../config/db");

const orderController = {
  async createOrder(req, res) {
    try {
      const { phone_number, address, note, payment_type, items } = req.body;

      const userId = req.user?.id;
      const userName = req.user?.username;
      console.log("req.user in createOrder:", req.user);
      if (!userId || !userName) {
        return res
          .status(401)
          .json({ error: "Unauthorized: missing user info" });
      }

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Order items are required" });
      }

      let total_quantity = 0;
      let total_price = 0;
      const resolvedItems = [];

      for (const item of items) {
        const { product_id, count } = item;

        const productRes = await pool.query(
          `SELECT id, price, stock FROM products WHERE id = $1`,
          [product_id]
        );

        if (productRes.rows.length === 0) {
          return res
            .status(404)
            .json({ error: `Product '${product_id}' not found` });
        }

        const product = productRes.rows[0];
        total_quantity += count;
        total_price += parseFloat(product.price) * count;

        resolvedItems.push({
          product_id: product.id,
          count: count,
        });
      }

      const orderResult = await pool.query(
        `INSERT INTO orders 
          (user_id, name, phone_number, address, note, total_quantity, total_price, payment_type)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id`,
        [
          userId,
          userName,
          phone_number,
          address,
          note,
          total_quantity,
          total_price,
          payment_type,
        ]
      );

      const orderId = orderResult.rows[0].id;

      for (const item of resolvedItems) {
        await pool.query(
          `INSERT INTO order_item (product_id, order_id, count) VALUES ($1, $2, $3)`,
          [item.product_id, orderId, item.count]
        );

        const stockUpdate = await pool.query(
          `UPDATE products SET stock = stock - $1 WHERE id = $2 AND stock >= $1`,
          [item.count, item.product_id]
        );

        if (stockUpdate.rowCount === 0) {
          return res.status(400).json({
            error: `Insufficient stock for product ID ${item.product_id}`,
          });
        }
      }

      res.status(201).json({ message: "Order created", order_id: orderId });
    } catch (error) {
      console.error("Create order error:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  },

  async getOrdersByUserId(req, res) {
    try {
      const userId = req.params.userId;

      const ordersRes = await pool.query(
        "SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC",
        [userId]
      );

      if (ordersRes.rows.length === 0) {
        return res.status(404).json({ error: "No orders found for this user" });
      }

      const orders = [];

      for (const order of ordersRes.rows) {
        const itemsRes = await pool.query(
          `SELECT oi.*, p.name AS product_name, p.main_image AS product_image, p.price AS product_price
         FROM order_item oi
         JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = $1`,
          [order.id]
        );

        orders.push({
          ...order,
          items: itemsRes.rows,
        });
      }

      res.json(orders);
    } catch (error) {
      console.error("Get orders by user error:", error);
      res.status(500).json({ error: "Failed to get orders by user" });
    }
  },
  async getAllOrders(req, res) {
    try {
      const ordersRes = await pool.query(
        "SELECT * FROM orders ORDER BY created_at ASC"
      );
      res.json(ordersRes.rows);
      console.log(ordersRes.rows);
    } catch (error) {
      console.error("Get all orders error:", error);
      res.status(500).json({ error: "Failed to get orders" });
    }
  },

  async updateOrderStatus(req, res) {
    try {
      const orderId = req.params.id;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }

      await pool.query(`UPDATE orders SET status = $1 WHERE id = $2`, [
        status,
        orderId,
      ]);

      res.json({ message: "Order status updated" });
    } catch (error) {
      console.error("Update status error:", error);
      res.status(500).json({ error: "Failed to update order status" });
    }
  },

  async deleteOrder(req, res) {
    try {
      const orderId = req.params.id;

      await pool.query("DELETE FROM orders WHERE id = $1", [orderId]);

      res.json({ message: "Order deleted" });
    } catch (error) {
      console.error("Delete order error:", error);
      res.status(500).json({ error: "Failed to delete order" });
    }
  },
};

module.exports = orderController;
