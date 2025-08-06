const express = require("express");
const router = express.Router();
const CategoryController = require("../controllers/categoryController");

const { authenticateToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roles");

router.get("/", CategoryController.getAll);

router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin"),
  CategoryController.create
);

router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  CategoryController.update
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  CategoryController.delete
);

module.exports = router;
