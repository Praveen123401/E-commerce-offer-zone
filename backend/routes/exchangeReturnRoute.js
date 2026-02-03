import express from "express";
import {
  createExchangeRequest,
  createReturnRequest,
  getExchangeReturnById,
  getUserExchangeReturns,
  approveExchangeReturn,
  rejectExchangeReturn,
  updateExchangeReturnStatus,
  getAllExchangeReturns
} from "../controllers/exchangeReturnController.js";
import { isAuthenticated } from "../middleware/isAuthonicated.js";

const router = express.Router();

// User routes
router.post("/exchange", isAuthenticated, createExchangeRequest);
router.post("/return", isAuthenticated, createReturnRequest);
router.get("/user", isAuthenticated, getUserExchangeReturns);
router.get("/:id", isAuthenticated, getExchangeReturnById);

// Admin routes
router.put("/:id/approve", isAuthenticated, approveExchangeReturn);
router.put("/:id/reject", isAuthenticated, rejectExchangeReturn);
router.put("/:id/status", isAuthenticated, updateExchangeReturnStatus);
router.get("/", isAuthenticated, getAllExchangeReturns);

export default router;
