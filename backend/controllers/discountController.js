import Discount from "../model/discountModel.js";

export const createDiscount = async (req, res) => {
  try {
    const { code, description, discountType, discountValue, startDate, endDate, minPurchaseAmount } = req.body;
    
    if (!code || !discountType || !discountValue || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: "Required fields missing" });
    }
    
    // Check if code already exists
    const existingCode = await Discount.findOne({ code: code.toUpperCase() });
    if (existingCode) {
      return res.status(400).json({ success: false, message: "Discount code already exists" });
    }
    
    const discount = new Discount({
      code: code.toUpperCase(),
      description,
      discountType,
      discountValue,
      startDate,
      endDate,
      minPurchaseAmount,
      createdBy: req.user.id
    });
    
    await discount.save();
    
    res.status(201).json({
      success: true,
      message: "Discount created successfully",
      data: discount
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const validateDiscount = async (req, res) => {
  try {
    const { code, totalAmount } = req.body;
    
    const discount = await Discount.findOne({ code: code.toUpperCase() });
    
    if (!discount) {
      return res.json({ success: false, message: "Discount code not found" });
    }
    
    if (!discount.isValid()) {
      return res.json({ success: false, message: "Discount code has expired" });
    }
    
    if (totalAmount < discount.minPurchaseAmount) {
      return res.json({
        success: false,
        message: `Minimum purchase amount of ₹${discount.minPurchaseAmount} required`
      });
    }
    
    if (discount.usageLimit && discount.currentUsage >= discount.usageLimit) {
      return res.json({ success: false, message: "Discount code usage limit reached" });
    }
    
    // Calculate discount amount
    let discountAmount = 0;
    if (discount.discountType === "percentage") {
      discountAmount = (totalAmount * discount.discountValue) / 100;
      if (discount.maxDiscount) {
        discountAmount = Math.min(discountAmount, discount.maxDiscount);
      }
    } else if (discount.discountType === "fixed") {
      discountAmount = discount.discountValue;
    }
    
    res.json({
      success: true,
      message: "Discount code is valid",
      data: {
        code: discount.code,
        discountType: discount.discountType,
        discountValue: discount.discountValue,
        discountAmount: discountAmount,
        finalAmount: totalAmount - discountAmount
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const applyDiscount = async (req, res) => {
  try {
    const { code } = req.body;
    const userId = req.user.id;
    
    const discount = await Discount.findOne({ code: code.toUpperCase() });
    
    if (!discount || !discount.isValid()) {
      return res.status(400).json({ success: false, message: "Invalid discount code" });
    }
    
    // Add user to usedBy
    discount.usedBy.push({ userId });
    discount.currentUsage += 1;
    
    await discount.save();
    
    res.json({ success: true, message: "Discount applied", data: discount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getActiveDiscounts = async (req, res) => {
  try {
    const now = new Date();
    const discounts = await Discount.find({
      active: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    });
    
    res.json({ success: true, count: discounts.length, data: discounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateDiscount = async (req, res) => {
  try {
    const discount = await Discount.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!discount) {
      return res.status(404).json({ success: false, message: "Discount not found" });
    }
    
    res.json({ success: true, message: "Discount updated", data: discount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteDiscount = async (req, res) => {
  try {
    const discount = await Discount.findByIdAndDelete(req.params.id);
    
    if (!discount) {
      return res.status(404).json({ success: false, message: "Discount not found" });
    }
    
    res.json({ success: true, message: "Discount deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllDiscounts = async (req, res) => {
  try {
    const discounts = await Discount.find().sort({ createdAt: -1 });
    res.json({ success: true, count: discounts.length, data: discounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
