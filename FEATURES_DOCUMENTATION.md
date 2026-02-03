# E-Commerce Features Documentation

## 🎯 New Features Added

### 1. **Product Discounts & Pricing**
- **Percentage-based discounts**: Apply discounts as percentages
- **Flexible pricing**: Support for original price and discounted price
- **Discount expiry**: Time-limited discount codes
- **Automatic calculation**: System automatically calculates discounted prices

**Model Fields:**
- `discountPercentage`: Discount percentage (0-100)
- `originalPrice`: Price before discount
- `discountCode`: Associated discount code
- `discountExpiry`: When discount expires

---

### 2. **Delivery & Dispatch Tracking**
- **Dispatch time**: How many days until product is dispatched
- **Delivery time**: Estimated days for delivery
- **Multiple delivery options**: Standard, Express, Same-Day
- **Shipping cost management**: Dynamic shipping charges
- **Free shipping threshold**: Automatic free shipping above a certain amount

**Delivery Options:**
- Standard (3-5 days)
- Express (1-2 days)
- Same-Day (within 24 hours)

---

### 3. **Order Management System**
Complete order lifecycle management with:
- Order creation and tracking
- Real-time status updates (Pending → Confirmed → Processing → Dispatched → In Transit → Delivered)
- Order history with timestamps
- Unique order numbers
- Tracking information (carrier, tracking number, URL)

**Order Statuses:**
- Pending
- Confirmed
- Processing
- Dispatched
- In Transit
- Delivered
- Cancelled
- Returned

---

### 4. **Discount Codes & Promotions**
- **Validation system**: Check if codes are valid, active, and applicable
- **Usage limits**: Control total usage and per-user limits
- **Minimum purchase**: Set minimum order value requirements
- **Category-specific**: Apply to specific product categories
- **Type variants**: Percentage, Fixed amount, Free Shipping, Buy One Get One

**Features:**
- Track which users used which codes
- Set expiry dates
- Maximum discount caps
- Min/Max constraints

---

### 5. **Exchange & Return Policy**
Complete exchange and return management:
- **Return window**: Configurable return period (e.g., 7 days)
- **Exchange window**: Separate exchange period
- **Return reasons**: Defective, Not as Described, Damaged, Wrong Item, Changed Mind, etc.
- **Return shipping**: Track return shipping details
- **Approval workflow**: Admin approval system
- **Refund tracking**: Monitor refund status

**Workflow:**
1. Customer requests exchange/return
2. Admin reviews and approves/rejects
3. System generates return label
4. Customer ships back
5. Admin confirms receipt
6. Process completion (refund or exchange)

---

### 6. **Special Offers & Promotions**
Dynamic offer system with:
- Flash sales
- Seasonal offers
- Bundle deals
- Category-wide sales
- Brand promotions

**Offer Types:**
- Percentage discount
- Fixed amount discount
- Free shipping
- Buy One Get One

---

### 7. **Payment System**
Support for multiple payment methods:
- Credit/Debit Card
- UPI
- Net Banking
- Cash on Delivery (COD)

Payment status tracking:
- Pending
- Completed
- Failed

---

## 📚 API Endpoints

### Products
```
GET    /api/v1/products              - Get all products with filters
GET    /api/v1/products/:id          - Get product by ID
GET    /api/v1/products/featured     - Get featured products
GET    /api/v1/products/category/:category - Get products by category
POST   /api/v1/products/check-stock  - Check product availability
POST   /api/v1/products/:id/review   - Add product review
```

### Orders
```
POST   /api/v1/orders                - Create order
GET    /api/v1/orders                - Get all orders (admin)
GET    /api/v1/orders/user           - Get user's orders
GET    /api/v1/orders/:id            - Get order details
PUT    /api/v1/orders/:id/status     - Update order status
PUT    /api/v1/orders/:id/tracking   - Update tracking info
POST   /api/v1/orders/:id/request-cancellation - Request cancellation
POST   /api/v1/orders/:id/approve-cancellation - Approve cancellation
```

### Discounts
```
POST   /api/v1/discounts             - Create discount
GET    /api/v1/discounts             - Get all discounts (admin)
GET    /api/v1/discounts/active      - Get active discounts
POST   /api/v1/discounts/validate    - Validate discount code
POST   /api/v1/discounts/apply       - Apply discount
PUT    /api/v1/discounts/:id         - Update discount
DELETE /api/v1/discounts/:id         - Delete discount
```

### Offers
```
GET    /api/v1/offers                - Get active offers
GET    /api/v1/offers/featured       - Get featured offers
GET    /api/v1/offers/category/:category - Get offers by category
POST   /api/v1/offers                - Create offer (admin)
PUT    /api/v1/offers/:id            - Update offer
DELETE /api/v1/offers/:id            - Delete offer
```

### Exchange & Return
```
POST   /api/v1/exchange-return/exchange - Request exchange
POST   /api/v1/exchange-return/return   - Request return
GET    /api/v1/exchange-return/user     - Get user's requests
GET    /api/v1/exchange-return/:id      - Get request details
PUT    /api/v1/exchange-return/:id/approve - Approve request
PUT    /api/v1/exchange-return/:id/reject  - Reject request
PUT    /api/v1/exchange-return/:id/status  - Update status
GET    /api/v1/exchange-return          - Get all requests (admin)
```

---

## 🏗️ Database Models

### Product Model
```javascript
{
  name, price, originalPrice, category, brand,
  discountPercentage, discountCode, discountExpiry,
  dispatchTime, deliveryTime, deliveryOptions,
  shippingCost, freeShippingAbove,
  offer: { type, value, startDate, endDate, description },
  returnable, returnDays, exchangeable, exchangeDays, cancelable,
  warranty: { duration, type },
  highlights, specifications,
  featured, active, reviews
}
```

### Order Model
```javascript
{
  userId, orderNumber, items[],
  subtotal, shippingCost, tax, discount, totalAmount,
  shippingAddress: { firstName, lastName, email, phone, address, city, state, zipCode, country },
  status, orderDate, confirmedDate, dispatchDate, deliveredDate,
  dispatchTime, estimatedDeliveryDays,
  trackingNumber, trackingURL, carrier,
  paymentMethod, paymentStatus, transactionId,
  exchangeRequests[], returnRequest, cancellationRequest,
  notes, history[]
}
```

### Discount Model
```javascript
{
  code, description, discountType, discountValue,
  startDate, endDate, active,
  minPurchaseAmount, maxDiscount,
  applicableCategories, applicableProducts,
  usageLimit, usagePerUser, currentUsage,
  usedBy: [{ userId, usedAt, orderId }]
}
```

### ExchangeReturn Model
```javascript
{
  orderId, userId, productId,
  type: "Exchange|Return|Refund",
  status: "Requested|Approved|Rejected|Shipped|Received|Completed|Cancelled",
  reason: { category, description, images },
  requestDate, approvedDate, shippedDate, receivedDate, completedDate,
  returnTrackingNumber, returnCarrier, returnShippingCost,
  resolutionType: "Replace|Refund|Exchange",
  newProductId, refundAmount, refundMethod, refundStatus,
  itemCondition, adminNotes, approvedBy, rejectionReason
}
```

### Offer Model
```javascript
{
  title, description, offerType,
  startDate, endDate, active,
  discountType, discountValue, maxDiscount,
  applicableType, applicableItems, applicableCategories, applicableBrands,
  minPurchaseAmount, maxUsers, minQuantity, maxQuantity,
  bannerImage, priority, featured,
  usageCount, usedBy[]
}
```

---

## 🎨 Frontend Components

### 1. **DiscountCodeInput.jsx**
Input field for discount code validation and application
- Validate codes in real-time
- Show discount details
- Display savings amount

### 2. **ProductFeatures.jsx**
Comprehensive product information display
- Discount badges
- Delivery information
- Exchange/return details
- Warranty information
- Tabbed interface

### 3. **OrderTracking.jsx**
Real-time order tracking
- Visual timeline of order status
- Estimated delivery date
- Carrier and tracking information
- Delivery updates

### 4. **ExchangeReturnForm.jsx**
Request form for exchanges and returns
- Select return/exchange type
- Provide reason
- Upload images
- Track request status

### 5. **OffersSection.jsx**
Display featured and active offers
- Beautiful offer cards
- Countdown timers
- Quick shop buttons

---

## 🔄 Integration Guide

### Update Redux Store
```javascript
// In store.js
import orderSlice from './orderSlice';
import discountSlice from './discountSlice';
import exchangeReturnSlice from './exchangeReturnSlice';

export default configureStore({
  reducer: {
    // ... existing reducers
    orders: orderSlice,
    discounts: discountSlice,
    exchangeReturn: exchangeReturnSlice
  }
});
```

### Use Components in Pages
```jsx
import ProductFeatures from '../components/ProductFeatures';
import OrderTracking from '../components/OrderTracking';
import DiscountCodeInput from '../components/DiscountCodeInput';
import ExchangeReturnForm from '../components/ExchangeReturnForm';
import OffersSection from '../components/OffersSection';

// In your page components
<ProductFeatures product={productData} />
<OrderTracking order={orderData} />
<DiscountCodeInput totalAmount={1000} onApply={handleApply} />
```

---

## 📊 Usage Examples

### Creating an Order with Discount
```javascript
const createOrderWithDiscount = async () => {
  const items = [
    { productId: '123', quantity: 2 }
  ];
  
  const order = await createOrder({
    items,
    paymentMethod: 'Credit Card',
    shippingAddress: { ... },
    discountCode: 'SAVE20'
  });
};
```

### Validating Discount Code
```javascript
const validateCode = async (code, total) => {
  const result = await validateDiscount(code, total);
  // Returns: { discountAmount, finalAmount, ... }
};
```

### Requesting Return
```javascript
const requestReturn = async () => {
  const result = await requestReturn({
    orderId: 'order123',
    productId: 'product123',
    reason: 'Defective',
    description: 'Product arrived damaged',
    images: ['url1', 'url2']
  });
};
```

---

## 🔐 Security Features

- JWT authentication on protected routes
- Admin-only operations verified
- User can only access own orders/requests
- Discount code usage limits enforced
- Transaction IDs tracked

---

## 🚀 Future Enhancements

1. **Loyalty Points**: Reward system for repeat purchases
2. **Coupons**: Generate and distribute coupons
3. **Wishlist Integration**: Link products to wishlists
4. **Review Ratings**: Detailed review and rating system
5. **Email Notifications**: Automatic status update emails
6. **SMS Tracking**: SMS notifications for order updates
7. **Inventory Management**: Real-time stock tracking
8. **Analytics Dashboard**: Sales and performance metrics

---

## ✅ Testing Checklist

- [ ] Test discount code validation
- [ ] Test order creation with multiple items
- [ ] Test order status updates
- [ ] Test return/exchange workflow
- [ ] Test delivery time calculations
- [ ] Test refund processing
- [ ] Test permission controls

---

## 📞 Support

For issues or questions, ensure all models are properly imported in your controllers and routes are registered in server.js.
