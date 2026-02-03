import React, { useState, useEffect } from 'react';
import { getAllOrders, getAllDiscounts, getAllOffers, getAllExchangeReturns } from '../lib/api-advanced';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    returnsRequests: 0
  });
  const [orders, setOrders] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [offers, setOffers] = useState([]);
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ordersRes = await getAllOrders();
        const discountsRes = await getAllDiscounts();
        const offersRes = getAllOffers();
        const returnsRes = await getAllExchangeReturns();

        const allOrders = ordersRes.data.data || [];
        const allReturns = returnsRes.data.data || [];

        setOrders(allOrders);
        setDiscounts(discountsRes.data.data || []);
        setOffers(offersRes.data.data || []);
        setReturns(allReturns);

        // Calculate stats
        const totalRevenue = allOrders.reduce((sum, o) => sum + o.totalAmount, 0);
        const pendingOrders = allOrders.filter(o => o.status === 'Pending').length;
        const returnsRequests = allReturns.filter(r => r.status === 'Requested').length;

        setStats({
          totalOrders: allOrders.length,
          totalRevenue,
          pendingOrders,
          returnsRequests
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your e-commerce platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
            <p className="text-gray-600 text-sm">Total Orders</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalOrders}</p>
            <p className="text-xs text-gray-500 mt-2">All time</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
            <p className="text-gray-600 text-sm">Total Revenue</p>
            <p className="text-3xl font-bold text-green-600">₹{stats.totalRevenue.toFixed(0)}</p>
            <p className="text-xs text-gray-500 mt-2">All orders</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
            <p className="text-gray-600 text-sm">Pending Orders</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</p>
            <p className="text-xs text-gray-500 mt-2">Awaiting action</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-600">
            <p className="text-gray-600 text-sm">Return Requests</p>
            <p className="text-3xl font-bold text-red-600">{stats.returnsRequests}</p>
            <p className="text-xs text-gray-500 mt-2">Pending review</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b">
            <div className="flex gap-8 px-6 overflow-x-auto">
              {['overview', 'orders', 'discounts', 'offers', 'returns'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab === 'overview' && '📊 Overview'}
                  {tab === 'orders' && `📦 Orders (${orders.length})`}
                  {tab === 'discounts' && `💰 Discounts (${discounts.length})`}
                  {tab === 'offers' && `🎁 Offers (${offers.length})`}
                  {tab === 'returns' && `↩️ Returns (${returns.length})`}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold text-blue-900 mb-2">Quick Actions</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                      + Add Product
                    </button>
                    <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
                      + Create Discount
                    </button>
                    <button className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
                      + Create Offer
                    </button>
                    <button className="bg-orange-600 text-white py-2 rounded hover:bg-orange-700">
                      + View Reports
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-bold mb-3">Recent Orders</h3>
                    {orders.slice(0, 5).map(order => (
                      <div key={order._id} className="py-2 border-b text-sm">
                        <p className="font-semibold">{order.orderNumber}</p>
                        <p className="text-gray-600">₹{order.totalAmount} - {order.status}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border rounded-lg p-4">
                    <h3 className="font-bold mb-3">Active Discounts</h3>
                    {discounts.slice(0, 5).map(discount => (
                      <div key={discount._id} className="py-2 border-b text-sm">
                        <p className="font-semibold">{discount.code}</p>
                        <p className="text-gray-600">{discount.discountValue}% - Used {discount.currentUsage} times</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <h3 className="font-bold mb-4">All Orders</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left">Order</th>
                        <th className="px-4 py-2 text-left">Customer</th>
                        <th className="px-4 py-2 text-left">Amount</th>
                        <th className="px-4 py-2 text-left">Status</th>
                        <th className="px-4 py-2 text-left">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order._id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-2">{order.orderNumber}</td>
                          <td className="px-4 py-2">{order.userId}</td>
                          <td className="px-4 py-2 font-semibold">₹{order.totalAmount}</td>
                          <td className="px-4 py-2">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                              order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-4 py-2 text-gray-600">
                            {new Date(order.orderDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Discounts Tab */}
            {activeTab === 'discounts' && (
              <div>
                <button className="mb-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  + Create Discount Code
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {discounts.map(discount => (
                    <div key={discount._id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold text-lg">{discount.code}</p>
                          <p className="text-gray-600 text-sm">{discount.description}</p>
                        </div>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-semibold">
                          {discount.discountValue}%
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Used: {discount.currentUsage}/{discount.usageLimit || '∞'}
                      </p>
                      <p className="text-sm text-gray-600">
                        Valid: {new Date(discount.startDate).toLocaleDateString()} - {new Date(discount.endDate).toLocaleDateString()}
                      </p>
                      <button className="mt-3 text-blue-600 text-sm hover:underline">Edit</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Offers Tab */}
            {activeTab === 'offers' && (
              <div>
                <button className="mb-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                  + Create Offer
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {offers.map(offer => (
                    <div key={offer._id} className="border rounded-lg p-4">
                      <p className="font-bold text-lg">{offer.title}</p>
                      <p className="text-gray-600 text-sm">{offer.description}</p>
                      <p className="mt-2 text-sm"><span className="font-semibold">Type:</span> {offer.offerType}</p>
                      <p className="text-sm"><span className="font-semibold">Discount:</span> {offer.discountValue}{offer.discountType === 'percentage' ? '%' : '₹'}</p>
                      <p className="text-sm text-gray-600">
                        Valid: {new Date(offer.startDate).toLocaleDateString()} - {new Date(offer.endDate).toLocaleDateString()}
                      </p>
                      <button className="mt-3 text-blue-600 text-sm hover:underline">Edit</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Returns Tab */}
            {activeTab === 'returns' && (
              <div>
                <div className="space-y-3">
                  {returns.map(request => (
                    <div key={request._id} className="border rounded-lg p-4 hover:shadow-md">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold">{request.type} Request</p>
                          <p className="text-sm text-gray-600">Reason: {request.reason?.category}</p>
                        </div>
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${
                          request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          request.status === 'Requested' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {request.status}
                        </span>
                      </div>
                      {request.status === 'Requested' && (
                        <div className="flex gap-2 mt-3">
                          <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                            Approve
                          </button>
                          <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
