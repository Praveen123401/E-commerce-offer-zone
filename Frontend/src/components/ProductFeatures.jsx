import React, { useState } from 'react';

export default function ProductFeatures({ product }) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!product) return null;

  const getDeliveryBadgeColor = (days) => {
    if (days <= 1) return 'bg-red-100 text-red-800';
    if (days <= 3) return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const calculateFinalPrice = () => {
    if (product.discountPercentage > 0) {
      return (product.price - (product.price * product.discountPercentage) / 100).toFixed(2);
    }
    return product.price;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Header with Price and Discount */}
      <div className="mb-6 pb-6 border-b">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-gray-900">₹{calculateFinalPrice()}</span>
          {product.discountPercentage > 0 && (
            <>
              <span className="text-xl text-gray-400 line-through">₹{product.price}</span>
              <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-semibold">
                {product.discountPercentage}% OFF
              </span>
            </>
          )}
        </div>
        {product.offer?.type !== 'none' && (
          <div className="mt-2 bg-blue-50 p-2 rounded text-sm text-blue-700">
            <span className="font-semibold">Special Offer:</span> {product.offer?.description}
          </div>
        )}
      </div>

      {/* Delivery Info */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getDeliveryBadgeColor(product.dispatchTime)}`}>
            {product.dispatchTime} day dispatch
          </div>
          <p className="text-xs text-gray-500 mt-1">Ready to ship</p>
        </div>
        <div className="text-center">
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getDeliveryBadgeColor(product.deliveryTime)}`}>
            {product.deliveryTime} days delivery
          </div>
          <p className="text-xs text-gray-500 mt-1">Standard shipping</p>
        </div>
        <div className="text-center">
          <div className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
            Free Returns
          </div>
          <p className="text-xs text-gray-500 mt-1">{product.returnDays} days</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b mb-4">
        <div className="flex gap-4">
          {['Overview', 'Delivery', 'Exchange/Return', 'Warranty'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`px-4 py-2 font-medium border-b-2 ${
                activeTab === tab.toLowerCase()
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {activeTab === 'overview' && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Key Highlights</h3>
            <ul className="space-y-2">
              {product.highlights?.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'delivery' && (
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded">
              <p className="font-semibold text-gray-900">Dispatch Time</p>
              <p className="text-sm text-gray-600 mt-1">{product.dispatchTime} business day(s) to prepare & dispatch</p>
            </div>
            <div className="p-3 bg-blue-50 rounded">
              <p className="font-semibold text-gray-900">Delivery Time</p>
              <p className="text-sm text-gray-600 mt-1">{product.deliveryTime} business day(s) standard delivery</p>
            </div>
            {product.deliveryOptions?.length > 0 && (
              <div className="p-3 bg-blue-50 rounded">
                <p className="font-semibold text-gray-900 mb-2">Express Options</p>
                {product.deliveryOptions.map((option, idx) => (
                  <p key={idx} className="text-sm text-gray-600">
                    {option.type}: {option.days} days - ₹{option.cost}
                  </p>
                ))}
              </div>
            )}
            <div className="p-3 bg-green-50 rounded">
              <p className="font-semibold text-gray-900">Free Shipping</p>
              <p className="text-sm text-gray-600 mt-1">
                {product.freeShippingAbove ? `Free on orders above ₹${product.freeShippingAbove}` : 'Free shipping available'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'exchange/return' && (
          <div className="space-y-3">
            {product.returnable && (
              <div className="p-3 bg-green-50 rounded border border-green-200">
                <p className="font-semibold text-green-900">✓ Returnable</p>
                <p className="text-sm text-gray-600 mt-1">Return within {product.returnDays} days of purchase</p>
              </div>
            )}
            {product.exchangeable && (
              <div className="p-3 bg-green-50 rounded border border-green-200">
                <p className="font-semibold text-green-900">✓ Exchangeable</p>
                <p className="text-sm text-gray-600 mt-1">Exchange within {product.exchangeDays} days of purchase</p>
              </div>
            )}
            {product.cancelable && (
              <div className="p-3 bg-green-50 rounded border border-green-200">
                <p className="font-semibold text-green-900">✓ Cancelable</p>
                <p className="text-sm text-gray-600 mt-1">Cancel before dispatch for full refund</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'warranty' && (
          <div className="space-y-3">
            {product.warranty?.duration ? (
              <div className="p-3 bg-blue-50 rounded">
                <p className="font-semibold text-gray-900">Warranty</p>
                <p className="text-sm text-gray-600 mt-1">
                  {product.warranty.duration} months {product.warranty.type} warranty
                </p>
              </div>
            ) : (
              <p className="text-sm text-gray-600">No warranty information available</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
