import mongoose from "mongoose";

const exchangeReturnSchema = new mongoose.Schema(
    {
        orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        
        // Request Type
        type: { type: String, enum: ["Exchange", "Return", "Refund"], required: true },
        status: {
            type: String,
            enum: ["Requested", "Approved", "Rejected", "Shipped", "Received", "Completed", "Cancelled"],
            default: "Requested"
        },
        
        // Reason & Details
        reason: {
            category: { type: String, enum: ["Defective", "Not as Described", "Damaged", "Wrong Item", "Changed Mind", "Size Issue", "Other"], required: true },
            description: String,
            images: [String] // Photos of the issue
        },
        
        // Timeline
        requestDate: { type: Date, default: Date.now },
        approvedDate: Date,
        shippedDate: Date,
        receivedDate: Date,
        completedDate: Date,
        
        // Return Shipping
        returnTrackingNumber: String,
        returnCarrier: String,
        returnShippingCost: { type: Number, default: 0 },
        returnShippingPaidBy: { type: String, enum: ["Seller", "Buyer"], default: "Seller" },
        
        // Resolution
        resolutionType: { type: String, enum: ["Replace", "Refund", "Exchange"], default: "Replace" },
        
        // For Exchange
        newProductId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        
        // For Return/Refund
        refundAmount: Number,
        refundMethod: { type: String, enum: ["Original Payment", "Store Credit"], default: "Original Payment" },
        refundStatus: { type: String, enum: ["Pending", "Processed", "Failed"], default: "Pending" },
        refundDate: Date,
        
        // Condition Notes
        itemCondition: { type: String, enum: ["Like New", "Good", "Fair", "Poor"], default: "Good" },
        adminNotes: String,
        
        // Approval Info
        approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        rejectionReason: String
    },
    { timestamps: true }
);

export default mongoose.model("ExchangeReturn", exchangeReturnSchema);
