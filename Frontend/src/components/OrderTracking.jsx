import React, { useState } from 'react';

export default function OrderTracking({ order }) {
  if (!order) return null;

  const statusSteps = ['Pending', 'Confirmed', 'Processing', 'Dispatched', 'In Transit', 'Delivered'];
  const currentStatusIndex = statusSteps.indexOf(order.status);

  const getStatusIcon = (step) => {
    const index = statusSteps.indexOf(step);
    if (index < currentStatusIndex) return '✓';
    if (index === currentStatusIndex) return '●';
    return '○';
  };

  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Order Tracking</h2>

      {/* Order Number and Status */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Order Number</p>
            <p className="font-bold text-lg">{order.orderNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Current Status</p>
            <p className={`font-bold text-lg ${
              order.status === 'Delivered' ? 'text-green-600' : 'text-blue-600'
            }`}>
              {order.status}
            </p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-6">
        <h3 className="font-semibold mb-4">Delivery Timeline</h3>
        <div className="space-y-4">
          {statusSteps.map((step, idx) => (
            <div key={step} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  idx < currentStatusIndex
                    ? 'bg-green-500 text-white'
                    : idx === currentStatusIndex
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}>
                  {getStatusIcon(step)}
                </div>
                {idx < statusSteps.length - 1 && (
                  <div className={`w-1 h-12 my-2 ${
                    idx < currentStatusIndex ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                )}
              </div>
              <div className="flex-1 pb-4">
                <p className="font-semibold text-gray-900">{step}</p>
                {step === 'Pending' && order.orderDate && (
                  <p className="text-sm text-gray-600">Ordered on {formatDate(order.orderDate)}</p>
                )}
                {step === 'Confirmed' && order.confirmedDate && (
                  <p className="text-sm text-gray-600">{formatDate(order.confirmedDate)}</p>
                )}
                {step === 'Dispatched' && order.dispatchDate && (
                  <p className="text-sm text-gray-600">{formatDate(order.dispatchDate)}</p>
                )}
                {step === 'Delivered' && order.deliveredDate && (
                  <p className="text-sm text-gray-600">{formatDate(order.deliveredDate)}</p>
                )}
                {(step === 'Dispatched' || step === 'In Transit') && order.trackingNumber && (
                  <p className="text-sm text-blue-600 mt-1">
                    Tracking: {order.trackingNumber} ({order.carrier})
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Estimated Delivery */}
      {order.estimatedDelivery && order.status !== 'Delivered' && (
        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-sm font-semibold text-yellow-900">Estimated Delivery</p>
          <p className="text-lg font-bold text-yellow-700 mt-1">
            {formatDate(order.estimatedDelivery)}
          </p>
        </div>
      )}

      {/* Tracking URL */}
      {order.trackingURL && (
        <div className="mt-6">
          <a
            href={order.trackingURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Track on Carrier Website →
          </a>
        </div>
      )}
    </div>
  );
}
