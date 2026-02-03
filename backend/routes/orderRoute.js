import express from "express";
import {
  createOrder,
  getOrderById,
  getUserOrders,
  updateOrderStatus,
  updateTrackingInfo,
  requestCancellation,
  approveCancellation,
  getAllOrders
} from "../controllers/orderController.js";
import { isAuthenticated } from "../middleware/isAuthonicated.js";

const router = express.Router();

// Protected routes
router.post("/", isAuthenticated, createOrder);
router.get("/user", isAuthenticated, getUserOrders);
router.get("/:id", isAuthenticated, getOrderById);
router.put("/:id/status", isAuthenticated, updateOrderStatus);
router.put("/:id/tracking", isAuthenticated, updateTrackingInfo);
router.post("/:id/request-cancellation", isAuthenticated, requestCancellation);
router.post("/:id/approve-cancellation", isAuthenticated, approveCancellation);

// Admin routes
router.get("/", isAuthenticated, getAllOrders);

export default router;
