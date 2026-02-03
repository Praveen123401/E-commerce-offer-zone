import ExchangeReturn from "../model/exchangeReturnModel.js";
import Order from "../model/orderModel.js";
import Product from "../model/productModel.js";

export const createExchangeRequest = async (req, res) => {
  try {
    const { orderId, productId, reason, description, images } = req.body;
    const userId = req.user.id;
    
    const order = await Order.findById(orderId);
    const product = await Product.findById(productId);
    
    if (!order || !product) {
      return res.status(404).json({ success: false, message: "Order or product not found" });
    }
    
    if (!product.exchangeable) {
      return res.status(400).json({ success: false, message: "This product cannot be exchanged" });
    }
    
    const daysSincePurchase = Math.floor((Date.now() - new Date(order.orderDate)) / (1000 * 60 * 60 * 24));
    if (daysSincePurchase > product.exchangeDays) {
      return res.status(400).json({
        success: false,
        message: `Exchange period of ${product.exchangeDays} days has expired`
      });
    }
    
    const exchangeRequest = new ExchangeReturn({
      orderId,
      userId,
      productId,
      type: "Exchange",
      reason: { category: reason, description, images },
      status: "Requested"
    });
    
    await exchangeRequest.save();
    
    res.status(201).json({
      success: true,
      message: "Exchange request created",
      data: exchangeRequest
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createReturnRequest = async (req, res) => {
  try {
    const { orderId, productId, reason, description, images } = req.body;
    const userId = req.user.id;
    
    const order = await Order.findById(orderId);
    const product = await Product.findById(productId);
    
    if (!order || !product) {
      return res.status(404).json({ success: false, message: "Order or product not found" });
    }
    
    if (!product.returnable) {
      return res.status(400).json({ success: false, message: "This product cannot be returned" });
    }
    
    const daysSincePurchase = Math.floor((Date.now() - new Date(order.orderDate)) / (1000 * 60 * 60 * 24));
    if (daysSincePurchase > product.returnDays) {
      return res.status(400).json({
        success: false,
        message: `Return period of ${product.returnDays} days has expired`
      });
    }
    
    const returnRequest = new ExchangeReturn({
      orderId,
      userId,
      productId,
      type: "Return",
      reason: { category: reason, description, images },
      status: "Requested"
    });
    
    await returnRequest.save();
    
    res.status(201).json({
      success: true,
      message: "Return request created",
      data: returnRequest
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getExchangeReturnById = async (req, res) => {
  try {
    const request = await ExchangeReturn.findById(req.params.id)
      .populate('orderId')
      .populate('productId')
      .populate('userId', 'firstName lastName email');
    
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }
    
    res.json({ success: true, data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserExchangeReturns = async (req, res) => {
  try {
    const userId = req.user.id;
    const requests = await ExchangeReturn.find({ userId })
      .populate('productId', 'name image')
      .populate('orderId', 'orderNumber')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const approveExchangeReturn = async (req, res) => {
  try {
    const { resolutionType, newProductId, refundAmount, adminNotes } = req.body;
    const adminId = req.user.id;
    
    const request = await ExchangeReturn.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }
    
    request.status = "Approved";
    request.approvedDate = new Date();
    request.approvedBy = adminId;
    request.resolutionType = resolutionType;
    request.adminNotes = adminNotes;
    
    if (resolutionType === "Refund") {
      request.refundAmount = refundAmount;
      request.refundStatus = "Pending";
    } else if (resolutionType === "Exchange") {
      request.newProductId = newProductId;
    }
    
    await request.save();
    
    res.json({ success: true, message: "Request approved", data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const rejectExchangeReturn = async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    
    const request = await ExchangeReturn.findByIdAndUpdate(
      req.params.id,
      {
        status: "Rejected",
        rejectionReason
      },
      { new: true }
    );
    
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }
    
    res.json({ success: true, message: "Request rejected", data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateExchangeReturnStatus = async (req, res) => {
  try {
    const { status, returnTrackingNumber, returnCarrier } = req.body;
    
    const request = await ExchangeReturn.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }
    
    request.status = status;
    
    if (status === "Shipped") {
      request.shippedDate = new Date();
      request.returnTrackingNumber = returnTrackingNumber;
      request.returnCarrier = returnCarrier;
    } else if (status === "Received") {
      request.receivedDate = new Date();
    } else if (status === "Completed") {
      request.completedDate = new Date();
      if (request.type === "Return" || request.resolutionType === "Refund") {
        request.refundStatus = "Processed";
      }
    }
    
    await request.save();
    
    res.json({ success: true, message: "Status updated", data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllExchangeReturns = async (req, res) => {
  try {
    const { status, type } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (type) filter.type = type;
    
    const requests = await ExchangeReturn.find(filter)
      .populate('userId', 'firstName lastName email')
      .populate('productId', 'name')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
