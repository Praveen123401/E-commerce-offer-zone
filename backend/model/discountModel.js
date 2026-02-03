import mongoose from "mongoose";

const discountSchema = new mongoose.Schema(
    {
        code: { type: String, unique: true, required: true, uppercase: true },
        description: String,
        
        // Discount Type
        discountType: { type: String, enum: ["percentage", "fixed", "freeShipping", "buyone-getone"], required: true },
        discountValue: { type: Number, required: true }, // % or fixed amount
        
        // Validity
        startDate: { type: Date, required: true },
        endDate: { type: Date, required: true },
        active: { type: Boolean, default: true },
        
        // Conditions
        minPurchaseAmount: { type: Number, default: 0 }, // Minimum order value
        maxDiscount: { type: Number }, // Maximum discount amount
        applicableCategories: [String], // Specific categories (leave empty for all)
        applicableProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
        
        // Usage Limits
        usageLimit: Number, // Total usage limit
        usagePerUser: { type: Number, default: 1 }, // Per customer limit
        currentUsage: { type: Number, default: 0 },
        
        // Users who've used this code
        usedBy: [
            {
                userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
                usedAt: { type: Date, default: Date.now },
                orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" }
            }
        ],
        
        // Business Info
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        notes: String
    },
    { timestamps: true }
);

// Check if discount is valid
discountSchema.methods.isValid = function () {
    const now = new Date();
    return this.active && now >= this.startDate && now <= this.endDate;
};

export default mongoose.model("Discount", discountSchema);
