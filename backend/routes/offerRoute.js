import express from "express";
import {
  createOffer,
  getOfferById,
  getActiveOffers,
  getFeaturedOffers,
  updateOffer,
  deleteOffer,
  getAllOffers,
  getOffersByCategory
} from "../controllers/offerController.js";
import { isAuthenticated } from "../middleware/isAuthonicated.js";

const router = express.Router();

// Public routes
router.get("/", getActiveOffers);
router.get("/featured", getFeaturedOffers);
router.get("/category/:category", getOffersByCategory);
router.get("/:id", getOfferById);

// Admin routes
router.post("/", isAuthenticated, createOffer);
router.put("/:id", isAuthenticated, updateOffer);
router.delete("/:id", isAuthenticated, deleteOffer);
router.get("/admin/all", isAuthenticated, getAllOffers);

export default router;
