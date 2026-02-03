import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: String,
        offerType: {
            type: String,
            enum: ["Flash Sale", "Seasonal", "Bundle", "Category Sale", "Brand Sale", "Festival"],
            required: true
        },
        
        // Validity Period
        startDate: { type: Date, required: true },
        endDate: { type: Date, required: true },
        active: { type: Boolean, default: true },
        
        // Discount Details
        discountType: { type: String, enum: ["percentage", "fixed"], required: true },
        discountValue: { type: Number, required: true },
        maxDiscount: Number, // Max discount amount in fixed offers
        
        // Applicable Items
        applicableType: { type: String, enum: ["All", "Category", "Product", "Brand"], default: "All" },
        applicableItems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
        applicableCategories: [String],
        applicableBrands: [String],
        
        // Conditions
        minPurchaseAmount: { type: Number, default: 0 },
        maxUsers: Number, // Total participants
        minQuantity: { type: Number, default: 1 },
        maxQuantity: Number,
        
        // Marketing
        bannerImage: String,
        priority: { type: Number, default: 0 }, // For display order
        featured: { type: Boolean, default: false },
        
        // Usage Tracking
        usageCount: { type: Number, default: 0 },
        usedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        
        // Status
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        notes: String
    },
    { timestamps: true }
);

// Check if offer is active
offerSchema.methods.isActive = function () {
    const now = new Date();
    return this.active && now >= this.startDate && now <= this.endDate;
};

export default mongoose.model("Offer", offerSchema);
