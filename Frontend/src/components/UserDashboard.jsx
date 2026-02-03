import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getOrders, getUserExchangeReturns } from '../lib/api-advanced';
import OrderTracking from './OrderTracking';

export default function UserDashboard() {
  const [orders, setOrders] = useState([]);
  const [exchangeReturns, setExchangeReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('orders');
  const [filterStatus, setFilterStatus] = useState('all');
  const user = useSelector(state => state.user);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ordersResponse = await getOrders();
        setOrders(ordersResponse.data.data || []);
        
        try {
          const returnsResponse = await getUserExchangeReturns();
          setExchangeReturns(returnsResponse.data.data || []);
        } catch (returnError) {
          console.log('Returns endpoint not available:', returnError.message);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setError(error.response?.data?.message || error.message);
        // If authentication fails, redirect to login
        if (error.response?.status === 401) {
          setTimeout(() => {
            window.location.href = '/login';
          }, 2000);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter orders by status
  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  // Calculate stats
  const totalOrders = orders.length;
  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const deliveredOrders = orders.filter(o => o.status === 'Delivered').length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center bg-red-50 p-8 rounded-lg">
          <p className="text-red-600 text-xl mb-4">⚠️ Error loading dashboard</p>
          <p className="text-gray-600">{error}</p>
          {error.includes('401') && (
            <p className="text-sm text-gray-500 mt-2">Redirecting to login...</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user?.firstName}!</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm">Total Orders</p>
            <p className="text-3xl font-bold text-blue-600">{totalOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm">Total Spent</p>
            <p className="text-3xl font-bold text-green-600">₹{totalSpent.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm">Pending Orders</p>
            <p className="text-3xl font-bold text-yellow-600">{pendingOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm">Delivered</p>
            <p className="text-3xl font-bold text-green-500">{deliveredOrders}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b">
            <div className="flex gap-8 px-6">
              <button
                onClick={() => setActiveTab('orders')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'orders'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                📦 Orders ({totalOrders})
              </button>
              <button
                onClick={() => setActiveTab('returns')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'returns'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                ↩️ Returns & Exchanges ({exchangeReturns.length})
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                {/* Filter */}
                <div className="mb-6 flex gap-2">
                  {['all', 'Pending', 'Confirmed', 'Dispatched', 'Delivered'].map(status => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                        filterStatus === status
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {status === 'all' ? 'All' : status}
                    </button>
                  ))}
                </div>

                {/* Orders List */}
                {filteredOrders.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <div className="text-6xl mb-4">📦</div>
                    <p className="text-gray-700 text-xl font-semibold mb-2">No orders yet</p>
                    <p className="text-gray-500 mb-6">Start shopping to see your orders here!</p>
                    <a 
                      href="/products" 
                      className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      Browse Products
                    </a>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {filteredOrders.map(order => (
                      <div key={order._id} className="border rounded-lg p-4 hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-bold text-lg">{order.orderNumber}</p>
                            <p className="text-sm text-gray-600">
                              Ordered on {new Date(order.orderDate).toLocaleDateString('en-IN')}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                            order.status === 'Dispatched' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {order.status}
                          </span>
                        </div>

                        {/* Items Preview */}
                        <div className="mb-4">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Items:</p>
                          {order.items?.slice(0, 2).map((item, idx) => (
                            <p key={idx} className="text-sm text-gray-600">
                              • {item.productName} x{item.quantity}
                            </p>
                          ))}
                          {order.items?.length > 2 && (
                            <p className="text-sm text-gray-600">
                              + {order.items.length - 2} more items
                            </p>
                          )}
                        </div>

                        {/* Order Total & Tracking */}
                        <div className="flex justify-between items-center pt-4 border-t">
                          <div>
                            <p className="text-sm text-gray-600">Total Amount</p>
                            <p className="text-lg font-bold text-gray-900">₹{order.totalAmount.toFixed(2)}</p>
                          </div>
                          {order.trackingNumber && (
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Tracking</p>
                              <p className="text-sm font-mono text-blue-600">{order.trackingNumber}</p>
                            </div>
                          )}
                          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Returns Tab */}
            {activeTab === 'returns' && (
              <div>
                {exchangeReturns.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No returns or exchanges</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {exchangeReturns.map(request => (
                      <div key={request._id} className="border rounded-lg p-4 hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-bold">
                              {request.type === 'Exchange' ? '⇄' : '↩️'} {request.type} Request
                            </p>
                            <p className="text-sm text-gray-600">
                              Reason: {request.reason?.category}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            request.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            request.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
                            request.status === 'Requested' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {request.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Requested on {new Date(request.requestDate).toLocaleDateString('en-IN')}
                        </p>
                        {request.refundAmount && (
                          <p className="text-sm font-semibold text-green-600 mt-2">
                            Refund: ₹{request.refundAmount}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
            Continue Shopping
          </button>
          <button className="bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 font-semibold">
            View Active Offers
          </button>
          <button className="bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 font-semibold">
            Account Settings
          </button>
        </div>
      </div>
    </div>
  );
}
