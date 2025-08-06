// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const UserController = require("../controllers/UserController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roles");

router.get("/", authenticateToken, authorizeRoles("admin"), UserController.getAll );

router.put("/:id", authenticateToken, UserController.update);

router.delete("/:id", authenticateToken, authorizeRoles("admin"), UserController.delete);

module.exports = router;
