import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        originalPrice: { type: Number }, // Price before discount
        category: { type: String, required: true },
        brand: { type: String },
        description: { type: String },
        image: { type: String },
        rating: { type: Number, min: 0, max: 5, default: 0 },
        stock: { type: Number, default: 0 },
        sku: { type: String, unique: true },
        
        // Discount & Pricing
        discountPercentage: { type: Number, default: 0, min: 0, max: 100 },
        discountCode: { type: String },
        discountExpiry: { type: Date },
        
        // Shipping & Delivery
        shippingCost: { type: Number, default: 0 },
        freeShippingAbove: { type: Number }, // Free shipping if order > this amount
        dispatchTime: { type: Number, default: 1 }, // Days to dispatch
        deliveryTime: { type: Number, default: 3 }, // Days for delivery
        deliveryOptions: [
            {
                type: { type: String, enum: ["Standard", "Express", "Same-Day"], default: "Standard" },
                days: { type: Number },
                cost: { type: Number, default: 0 }
            }
        ],
        
        // Offers & Promotions
        offer: {
            type: { type: String, enum: ["percentage", "fixed", "buyone-getone", "none"], default: "none" },
            value: { type: Number, default: 0 },
            startDate: { type: Date },
            endDate: { type: Date },
            description: { type: String }
        },
        
        // Exchange & Return Policy
        returnable: { type: Boolean, default: true },
        returnDays: { type: Number, default: 7 }, // Days within which product can be returned
        exchangeable: { type: Boolean, default: true },
        exchangeDays: { type: Number, default: 7 },
        cancelable: { type: Boolean, default: true },
        
        // Warranty & Support
        warranty: {
            duration: { type: Number }, // Months
            type: { type: String, enum: ["Manufacturer", "Seller", "Extended"], default: "Manufacturer" }
        },
        highlights: [String], // Key features
        specifications: mongoose.Schema.Types.Mixed, // Detailed specs
        
        // Admin & Status
        featured: { type: Boolean, default: false },
        active: { type: Boolean, default: true },
        reviews: [
            {
                userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
                rating: { type: Number, min: 1, max: 5 },
                comment: String,
                createdAt: { type: Date, default: Date.now }
            }
        ]
    },
    { timestamps: true }
);

// Calculate discounted price
productSchema.methods.getDiscountedPrice = function () {
    if (this.discountPercentage > 0) {
        return this.price - (this.price * this.discountPercentage) / 100;
    }
    return this.price;
};

export default mongoose.model("Product", productSchema);
