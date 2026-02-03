import Order from "../model/orderModel.js";
import Product from "../model/productModel.js";
import User from "../model/userModel.js";

export const createOrder = async (req, res) => {
  try {
    const { items, paymentMethod, shippingAddress } = req.body;
    const userId = req.user.id;
    
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "No items in order" });
    }
    
    let subtotal = 0;
    const orderItems = [];
    
    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({ success: false, message: `Product ${item.productId} not found` });
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
      }
      
      const itemPrice = product.getDiscountedPrice();
      const itemTotal = itemPrice * item.quantity;
      subtotal += itemTotal;
      
      orderItems.push({
        productId: product._id,
        productName: product.name,
        price: itemPrice,
        quantity: item.quantity,
        discount: product.discountPercentage,
        totalPrice: itemTotal
      });
      
      // Update stock
      product.stock -= item.quantity;
      await product.save();
    }
    
    // Calculate shipping cost with free shipping threshold
    let shippingCost = req.body.shippingCost || 0;

    // Check if any product has free shipping threshold and subtotal meets it
    for (const item of orderItems) {
      const product = await Product.findById(item.productId);
      if (product?.freeShippingAbove && subtotal >= product.freeShippingAbove) {
        shippingCost = 0;
        break;
      }
    }
    
    const tax = subtotal * 0.18; // 18% GST (India)
    const totalAmount = subtotal + shippingCost + tax;
    
    const order = new Order({
      userId,
      items: orderItems,
      subtotal,
      shippingCost,
      tax,
      totalAmount,
      paymentMethod,
      shippingAddress,
      dispatchTime: items[0]?.dispatchTime || 1,
      estimatedDeliveryDays: items[0]?.deliveryTime || 3,
      estimatedDelivery: new Date(Date.now() + (items[0]?.deliveryTime || 3) * 24 * 60 * 60 * 1000)
    });
    
    await order.save();
    
    // Add to history
    order.history.push({
      status: "Pending",
      note: "Order created successfully"
    });
    await order.save();
    
    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.productId')
      .populate('userId', 'firstName lastName email');
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId })
      .populate('items.productId', 'name image')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    
    // Update status dates
    if (status === "Confirmed") order.confirmedDate = new Date();
    if (status === "Dispatched") order.dispatchDate = new Date();
    if (status === "Delivered") order.deliveredDate = new Date();
    
    // Add to history
    order.history.push({ status, note: note || `Order status updated to ${status}` });
    
    await order.save();
    
    res.json({ success: true, message: "Order updated", data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTrackingInfo = async (req, res) => {
  try {
    const { trackingNumber, carrier, estimatedDelivery } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        trackingNumber,
        carrier,
        estimatedDelivery,
        trackingURL: `https://tracking.example.com/${trackingNumber}`
      },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    
    res.json({ success: true, message: "Tracking info updated", data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const requestCancellation = async (req, res) => {
  try {
    const { reason } = req.body;
    
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    
    if (!["Pending", "Confirmed"].includes(order.status)) {
      return res.status(400).json({ success: false, message: "Cannot cancel this order in current status" });
    }
    
    order.cancellationRequest = {
      reason,
      status: "Requested",
      requestDate: new Date()
    };
    
    await order.save();
    
    res.json({ success: true, message: "Cancellation requested", data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const approveCancellation = async (req, res) => {
  try {
    const { refundAmount } = req.body;
    
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    
    order.status = "Cancelled";
    order.cancellationRequest.status = "Approved";
    order.cancellationRequest.cancelledDate = new Date();
    order.cancellationRequest.refundAmount = refundAmount || order.totalAmount;
    
    order.history.push({
      status: "Cancelled",
      note: "Cancellation approved"
    });
    
    await order.save();
    
    res.json({ success: true, message: "Cancellation approved", data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    
    const orders = await Order.find(filter)
      .populate('userId', 'firstName lastName email')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
