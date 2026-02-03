import Offer from "../model/offerModel.js";

export const createOffer = async (req, res) => {
  try {
    const { title, description, offerType, discountType, discountValue, startDate, endDate } = req.body;
    
    if (!title || !offerType || !discountType || !discountValue || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: "Required fields missing" });
    }
    
    const offer = new Offer({
      title,
      description,
      offerType,
      discountType,
      discountValue,
      startDate,
      endDate,
      createdBy: req.user.id,
      ...req.body
    });
    
    await offer.save();
    
    res.status(201).json({
      success: true,
      message: "Offer created successfully",
      data: offer
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOfferById = async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id)
      .populate('applicableProducts', 'name price')
      .populate('createdBy', 'firstName lastName');
    
    if (!offer) {
      return res.status(404).json({ success: false, message: "Offer not found" });
    }
    
    res.json({ success: true, data: offer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getActiveOffers = async (req, res) => {
  try {
    const now = new Date();
    const offers = await Offer.find({
      active: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    })
      .populate('applicableProducts', 'name price')
      .sort({ priority: -1, createdAt: -1 });
    
    res.json({ success: true, count: offers.length, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFeaturedOffers = async (req, res) => {
  try {
    const now = new Date();
    const offers = await Offer.find({
      active: true,
      featured: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    })
      .sort({ priority: -1 })
      .limit(5);
    
    res.json({ success: true, count: offers.length, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOffer = async (req, res) => {
  try {
    const offer = await Offer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!offer) {
      return res.status(404).json({ success: false, message: "Offer not found" });
    }
    
    res.json({ success: true, message: "Offer updated", data: offer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteOffer = async (req, res) => {
  try {
    const offer = await Offer.findByIdAndDelete(req.params.id);
    
    if (!offer) {
      return res.status(404).json({ success: false, message: "Offer not found" });
    }
    
    res.json({ success: true, message: "Offer deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOffers = async (req, res) => {
  try {
    const { offerType } = req.query;
    const filter = offerType ? { offerType } : {};
    
    const offers = await Offer.find(filter)
      .populate('createdBy', 'firstName lastName')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, count: offers.length, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOffersByCategory = async (req, res) => {
  try {
    const category = req.params.category;
    const now = new Date();
    
    const offers = await Offer.find({
      active: true,
      applicableCategories: category,
      startDate: { $lte: now },
      endDate: { $gte: now }
    })
      .sort({ priority: -1 });
    
    res.json({ success: true, count: offers.length, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
