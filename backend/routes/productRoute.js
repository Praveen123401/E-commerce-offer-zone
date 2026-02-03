import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
  getFeaturedProducts,
  getProductsByCategory,
  checkStock
} from "../controllers/productController.js";
import { isAuthenticated } from "../middleware/isAuthonicated.js";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/featured", getFeaturedProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/:id", getProductById);
router.post("/check-stock", checkStock);

// Admin/Protected routes
router.post("/", isAuthenticated, createProduct);
router.put("/:id", isAuthenticated, updateProduct);
router.delete("/:id", isAuthenticated, deleteProduct);

// User routes
router.post("/:id/review", isAuthenticated, addProductReview);

export default router;
