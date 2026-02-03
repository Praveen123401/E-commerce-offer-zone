import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        
        // Order Details
        orderNumber: { type: String, unique: true, required: true },
        items: [
            {
                productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
                productName: String,
                price: Number,
                quantity: { type: Number, default: 1 },
                discount: { type: Number, default: 0 },
                totalPrice: Number
            }
        ],
        
        // Pricing
        subtotal: { type: Number, required: true },
        shippingCost: { type: Number, default: 0 },
        tax: { type: Number, default: 0 },
        discount: { type: Number, default: 0 },
        discountCode: String,
        totalAmount: { type: Number, required: true },
        
        // Shipping Address
        shippingAddress: {
            firstName: String,
            lastName: String,
            email: String,
            phone: String,
            address: String,
            city: String,
            state: String,
            zipCode: String,
            country: String
        },
        
        // Delivery Tracking
        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Processing", "Dispatched", "In Transit", "Delivered", "Cancelled", "Returned"],
            default: "Pending"
        },
        
        // Timeline
        orderDate: { type: Date, default: Date.now },
        confirmedDate: Date,
        dispatchDate: Date,
        estimatedDelivery: Date,
        deliveredDate: Date,
        
        // Dispatch & Delivery Info
        dispatchTime: Number, // Days to dispatch
        estimatedDeliveryDays: Number,
        trackingNumber: String,
        trackingURL: String,
        carrier: String,
        
        // Payment
        paymentMethod: { type: String, enum: ["Credit Card", "Debit Card", "UPI", "Net Banking", "COD"], required: true },
        paymentStatus: { type: String, enum: ["Pending", "Completed", "Failed"], default: "Pending" },
        transactionId: String,
        
        // Exchange & Return
        exchangeRequests: [
            {
                reason: String,
                status: { type: String, enum: ["Requested", "Approved", "Rejected", "Completed"], default: "Requested" },
                requestDate: { type: Date, default: Date.now },
                resolutionDate: Date
            }
        ],
        
        returnRequest: {
            reason: String,
            status: { type: String, enum: ["None", "Requested", "Approved", "Rejected", "Completed"], default: "None" },
            requestDate: Date,
            resolvedDate: Date,
            refundAmount: Number,
            refundStatus: { type: String, enum: ["Pending", "Processed"], default: "Pending" }
        },
        
        // Cancellation
        cancellationRequest: {
            reason: String,
            status: { type: String, enum: ["None", "Requested", "Approved", "Rejected"], default: "None" },
            requestDate: Date,
            cancelledDate: Date,
            refundAmount: Number,
            refundStatus: { type: String, enum: ["Pending", "Processed"], default: "Pending" }
        },
        
        // Notes & History
        notes: String,
        history: [
            {
                status: String,
                timestamp: { type: Date, default: Date.now },
                note: String
            }
        ]
    },
    { timestamps: true }
);

// Generate unique order number
orderSchema.pre("save", async function (next) {
    if (this.isNew) {
        this.orderNumber = "ORD-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    }
    next();
});

export default mongoose.model("Order", orderSchema);
