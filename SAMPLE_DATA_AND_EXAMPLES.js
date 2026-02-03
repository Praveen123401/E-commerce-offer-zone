// Sample Data for Testing E-Commerce Features

// ==================== SAMPLE PRODUCTS ====================
const sampleProducts = [
  {
    name: 'Samsung Galaxy S24 Ultra',
    price: 119999,
    originalPrice: 129999,
    category: 'Mobiles',
    brand: 'Samsung',
    description: 'Latest flagship with 200MP camera',
    discountPercentage: 7.7,
    dispatchTime: 1,
    deliveryTime: 2,
    shippingCost: 0,
    freeShippingAbove: 50000,
    returnable: true,
    returnDays: 7,
    exchangeable: true,
    exchangeDays: 7,
    cancelable: true,
    warranty: {
      duration: 12,
      type: 'Manufacturer'
    },
    offer: {
      type: 'percentage',
      value: 5,
      description: 'Bank offers on HDFC cards'
    },
    highlights: [
      '200MP main camera',
      '5000mAh battery',
      '120Hz display',
      '5G enabled'
    ]
  }
];

// ==================== SAMPLE DISCOUNT CODES ====================
const sampleDiscountCodes = [
  {
    code: 'SAVE20',
    description: '20% off on all products',
    discountType: 'percentage',
    discountValue: 20,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-12-31'),
    minPurchaseAmount: 500,
    maxDiscount: 5000,
    active: true,
    usageLimit: 1000,
    usagePerUser: 1
  },
  {
    code: 'SUMMER50',
    description: 'Flat ₹500 off on summer collection',
    discountType: 'fixed',
    discountValue: 500,
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-08-31'),
    minPurchaseAmount: 2000,
    active: true,
    usageLimit: 500,
    usagePerUser: 2
  },
  {
    code: 'FREESHIP',
    description: 'Free shipping on all orders',
    discountType: 'freeShipping',
    discountValue: 0,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-12-31'),
    minPurchaseAmount: 0,
    active: true
  },
  {
    code: 'BOGO',
    description: 'Buy one get one on selected items',
    discountType: 'buyone-getone',
    discountValue: 100,
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-02-28'),
    applicableCategories: ['Mobiles'],
    active: true,
    usageLimit: 200
  }
];

// ==================== SAMPLE OFFERS ====================
const sampleOffers = [
  {
    title: 'Flash Sale - Up to 70% OFF',
    description: 'Limited time flash sale on electronics',
    offerType: 'Flash Sale',
    discountType: 'percentage',
    discountValue: 70,
    startDate: new Date('2024-01-10'),
    endDate: new Date('2024-01-15'),
    active: true,
    featured: true,
    priority: 1,
    bannerImage: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop'
  },
  {
    title: 'Republic Day Special',
    description: '20% off on all products + extra 10% with code',
    offerType: 'Seasonal',
    discountType: 'percentage',
    discountValue: 20,
    startDate: new Date('2024-01-20'),
    endDate: new Date('2024-01-30'),
    active: true,
    featured: true,
    priority: 2,
    minPurchaseAmount: 1000
  },
  {
    title: 'Bundle Offer - Buy 2 Get 1',
    description: 'Buy 2 products from Mobiles, get 1 free',
    offerType: 'Bundle',
    discountType: 'fixed',
    discountValue: 0,
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-02-15'),
    active: true,
    applicableCategories: ['Mobiles'],
    minQuantity: 2
  }
];

// ==================== SAMPLE ORDER ====================
const sampleOrder = {
  userId: 'user123',
  items: [
    {
      productId: 'product123',
      productName: 'Samsung Galaxy S24 Ultra',
      price: 119999,
      quantity: 1,
      discount: 7.7,
      totalPrice: 119999
    }
  ],
  subtotal: 119999,
  shippingCost: 0,
  tax: 21599.82,
  discount: 0,
  totalAmount: 141598.82,
  paymentMethod: 'Credit Card',
  paymentStatus: 'Completed',
  transactionId: 'TXN-20240110-123456',
  shippingAddress: {
    firstName: 'Raj',
    lastName: 'Kumar',
    email: 'raj@example.com',
    phone: '9876543210',
    address: '123 Main Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400001',
    country: 'India'
  },
  dispatchTime: 1,
  estimatedDeliveryDays: 2,
  estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  status: 'Dispatched',
  orderDate: new Date('2024-01-10'),
  confirmedDate: new Date('2024-01-10'),
  dispatchDate: new Date('2024-01-11'),
  trackingNumber: 'TRACK20240111001',
  trackingURL: 'https://tracking.example.com/TRACK20240111001',
  carrier: 'FedEx'
};

// ==================== SAMPLE RETURN REQUEST ====================
const sampleReturnRequest = {
  orderId: 'order123',
  userId: 'user123',
  productId: 'product123',
  type: 'Return',
  status: 'Approved',
  reason: {
    category: 'Defective',
    description: 'Screen is not responding to touch',
    images: ['https://example.com/img1.jpg']
  },
  requestDate: new Date('2024-01-15'),
  approvedDate: new Date('2024-01-16'),
  shippedDate: new Date('2024-01-17'),
  returnTrackingNumber: 'RET20240117001',
  returnCarrier: 'DHL',
  returnShippingCost: 0,
  resolutionType: 'Refund',
  refundAmount: 119999,
  refundStatus: 'Pending'
};

// ==================== SAMPLE EXCHANGE REQUEST ====================
const sampleExchangeRequest = {
  orderId: 'order456',
  userId: 'user456',
  productId: 'product456',
  type: 'Exchange',
  status: 'Approved',
  reason: {
    category: 'Size Issue',
    description: 'Size XL is too large, need Medium',
    images: []
  },
  requestDate: new Date('2024-01-12'),
  approvedDate: new Date('2024-01-13'),
  resolutionType: 'Exchange',
  newProductId: 'product789',
  shippedDate: new Date('2024-01-14')
};

// ==================== CURL COMMANDS FOR TESTING ====================

/*
// 1. VALIDATE DISCOUNT CODE
curl -X POST http://localhost:3000/api/v1/discounts/validate \
  -H "Content-Type: application/json" \
  -d '{
    "code": "SAVE20",
    "totalAmount": 10000
  }'

// Expected Response:
{
  "success": true,
  "message": "Discount code is valid",
  "data": {
    "code": "SAVE20",
    "discountType": "percentage",
    "discountValue": 20,
    "discountAmount": 2000,
    "finalAmount": 8000
  }
}

// ==================== 

// 2. CREATE ORDER
curl -X POST http://localhost:3000/api/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "items": [
      {
        "productId": "product123",
        "quantity": 1
      }
    ],
    "paymentMethod": "Credit Card",
    "shippingCost": 0,
    "shippingAddress": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "address": "123 Main St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "zipCode": "400001",
      "country": "India"
    }
  }'

// ====================

// 3. GET ORDER DETAILS
curl -X GET http://localhost:3000/api/v1/orders/ORDER_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

// ====================

// 4. UPDATE ORDER STATUS
curl -X PUT http://localhost:3000/api/v1/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "status": "Dispatched",
    "note": "Dispatched with FedEx"
  }'

// ====================

// 5. UPDATE TRACKING INFO
curl -X PUT http://localhost:3000/api/v1/orders/ORDER_ID/tracking \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "trackingNumber": "TRACK20240111001",
    "carrier": "FedEx",
    "estimatedDelivery": "2024-01-13"
  }'

// ====================

// 6. REQUEST RETURN
curl -X POST http://localhost:3000/api/v1/exchange-return/return \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "orderId": "ORDER_ID",
    "productId": "PRODUCT_ID",
    "reason": "Defective",
    "description": "Product is not working properly",
    "images": []
  }'

// ====================

// 7. REQUEST EXCHANGE
curl -X POST http://localhost:3000/api/v1/exchange-return/exchange \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "orderId": "ORDER_ID",
    "productId": "PRODUCT_ID",
    "reason": "Size Issue",
    "description": "Need a different size",
    "images": []
  }'

// ====================

// 8. APPROVE RETURN (ADMIN)
curl -X PUT http://localhost:3000/api/v1/exchange-return/REQUEST_ID/approve \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "resolutionType": "Refund",
    "refundAmount": 119999,
    "adminNotes": "Approved - item was defective"
  }'

// ====================

// 9. GET ACTIVE OFFERS
curl -X GET http://localhost:3000/api/v1/offers

// ====================

// 10. GET ACTIVE DISCOUNTS
curl -X GET http://localhost:3000/api/v1/discounts/active

*/

// ==================== JAVASCRIPT USAGE EXAMPLES ====================

// Example 1: Validate and apply discount code
async function applyDiscountCode() {
  const totalAmount = 10000;
  const code = 'SAVE20';

  try {
    const response = await fetch('http://localhost:3000/api/v1/discounts/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, totalAmount })
    });

    const data = await response.json();
    if (data.success) {
      console.log('Discount applied!');
      console.log('Save: ₹' + data.data.discountAmount);
      console.log('Final Amount: ₹' + data.data.finalAmount);
    } else {
      console.error('Invalid code: ' + data.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example 2: Create an order
async function createOrder(token) {
  const orderData = {
    items: [
      { productId: 'product123', quantity: 2 }
    ],
    paymentMethod: 'Credit Card',
    shippingAddress: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: '9876543210',
      address: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India'
    }
  };

  try {
    const response = await fetch('http://localhost:3000/api/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });

    const data = await response.json();
    if (data.success) {
      console.log('Order created!');
      console.log('Order Number:', data.data.orderNumber);
      console.log('Total Amount:', data.data.totalAmount);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example 3: Track order status
async function trackOrder(orderId, token) {
  try {
    const response = await fetch(`http://localhost:3000/api/v1/orders/${orderId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await response.json();
    if (data.success) {
      const order = data.data;
      console.log('Order Status:', order.status);
      console.log('Tracking Number:', order.trackingNumber);
      console.log('Estimated Delivery:', order.estimatedDelivery);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example 4: Request return
async function requestReturn(orderId, productId, token) {
  const returnData = {
    orderId,
    productId,
    reason: 'Defective',
    description: 'Screen not responding',
    images: []
  };

  try {
    const response = await fetch('http://localhost:3000/api/v1/exchange-return/return', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(returnData)
    });

    const data = await response.json();
    if (data.success) {
      console.log('Return request submitted!');
      console.log('Request ID:', data.data._id);
      console.log('Status:', data.data.status);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

export {
  sampleProducts,
  sampleDiscountCodes,
  sampleOffers,
  sampleOrder,
  sampleReturnRequest,
  sampleExchangeRequest,
  applyDiscountCode,
  createOrder,
  trackOrder,
  requestReturn
};
