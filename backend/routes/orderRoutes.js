const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roles");

router.post("/", authenticateToken, orderController.createOrder);

router.get("/:userId", authenticateToken, orderController.getOrdersByUserId);

router.get(
  "/",
  authenticateToken,
  authorizeRoles("admin"),
  orderController.getAllOrders
);

router.put(
  "/:id/status",
  authenticateToken,
  authorizeRoles("admin"),
  orderController.updateOrderStatus
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  orderController.deleteOrder
);

module.exports = router;
