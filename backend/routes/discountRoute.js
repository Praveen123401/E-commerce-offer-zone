import express from "express";
import {
  createDiscount,
  validateDiscount,
  applyDiscount,
  getActiveDiscounts,
  updateDiscount,
  deleteDiscount,
  getAllDiscounts
} from "../controllers/discountController.js";
import { isAuthenticated } from "../middleware/isAuthonicated.js";

const router = express.Router();

// Public routes
router.get("/active", getActiveDiscounts);
router.post("/validate", validateDiscount);

// Protected routes
router.post("/", isAuthenticated, createDiscount);
router.post("/apply", isAuthenticated, applyDiscount);
router.put("/:id", isAuthenticated, updateDiscount);
router.delete("/:id", isAuthenticated, deleteDiscount);

// Admin routes
router.get("/", isAuthenticated, getAllDiscounts);

export default router;
