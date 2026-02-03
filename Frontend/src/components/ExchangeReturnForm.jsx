import React, { useState } from 'react';
import { requestReturn, requestExchange } from '../lib/api-advanced';

export default function ExchangeReturnForm({ order, orderId, productId, onSuccess }) {
  const [requestType, setRequestType] = useState('return');
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    // In a real app, upload to cloud storage and get URLs
    setImages(files.map(f => f.name));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const requestData = {
        orderId,
        productId,
        reason,
        description,
        images
      };

      let response;
      if (requestType === 'return') {
        response = await requestReturn(requestData);
      } else {
        response = await requestExchange(requestData);
      }

      if (response.data.success) {
        setSuccess(`${requestType === 'return' ? 'Return' : 'Exchange'} request submitted successfully!`);
        setReason('');
        setDescription('');
        setImages([]);
        if (onSuccess) onSuccess(response.data.data);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting request');
    } finally {
      setLoading(false);
    }
  };

  const reasons = {
    return: ['Defective', 'Not as Described', 'Damaged', 'Wrong Item', 'Changed Mind'],
    exchange: ['Defective', 'Not as Described', 'Damaged', 'Size Issue', 'Wrong Item']
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Request Return or Exchange</h2>

      {/* Type Selection */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        {['return', 'exchange'].map(type => (
          <button
            key={type}
            onClick={() => setRequestType(type)}
            className={`p-4 rounded-lg border-2 font-semibold capitalize transition ${
              requestType === type
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
            }`}
          >
            {type === 'return' ? '↩ Return' : '⇄ Exchange'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Reason Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Reason for {requestType}
          </label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="">Select a reason</option>
            {reasons[requestType]?.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Detailed Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain why you want to return/exchange this product"
            rows="4"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            Upload Images (optional)
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
          {images.length > 0 && (
            <p className="text-sm text-gray-600 mt-2">{images.length} image(s) selected</p>
          )}
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Processing Time:</span> Your request will be reviewed within 2-3 business days.
            Once approved, we'll send you a return shipping label.
          </p>
        </div>

        {/* Error/Success Messages */}
        {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded">{error}</p>}
        {success && <p className="text-sm text-green-600 bg-green-50 p-3 rounded">{success}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !reason}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold"
        >
          {loading ? 'Submitting...' : `Submit ${requestType === 'return' ? 'Return' : 'Exchange'} Request`}
        </button>
      </form>
    </div>
  );
}
