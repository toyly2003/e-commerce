const express = require("express");
const router = express.Router();
const ProductController = require("../controllers/productController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roles");
const upload = require("../config/multer");

router.get("/", ProductController.getAll);
router.get("/bestsellers", ProductController.getBestSellers);
router.get("/lowstock", ProductController.getLowStock);
router.post(
  "/",
  authenticateToken,
  authorizeRoles("admin"),
  upload.fields([
    { name: "main", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  ProductController.create
);

router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  upload.fields([
    { name: "main", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  ProductController.update
);

router.delete(
  "/:id",
  authenticateToken,
  authorizeRoles("admin"),
  ProductController.delete
);

module.exports = router;
