import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { validateDiscount, applyDiscount } from '../lib/api-advanced';
import { 
  validateDiscountStart, 
  validateDiscountSuccess, 
  validateDiscountError,
  removeDiscount 
} from '../redux/discountSlice';

export default function DiscountCodeInput({ totalAmount, onApply }) {
  const [code, setCode] = useState('');
  const dispatch = useDispatch();
  const { loading, discountInfo, error } = useSelector(state => state.discounts);

  const handleValidate = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    try {
      dispatch(validateDiscountStart());
      const response = await validateDiscount(code, totalAmount);
      
      if (response.data.success) {
        dispatch(validateDiscountSuccess(response.data.data));
        onApply(response.data.data);
      } else {
        dispatch(validateDiscountError(response.data.message));
      }
    } catch (err) {
      dispatch(validateDiscountError(err.response?.data?.message || 'Error validating code'));
    }
  };

  const handleRemove = () => {
    setCode('');
    dispatch(removeDiscount());
    onApply(null);
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="font-semibold mb-3">Apply Discount Code</h3>
      
      {!discountInfo ? (
        <form onSubmit={handleValidate} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Enter discount code"
            className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Checking...' : 'Apply'}
          </button>
        </form>
      ) : (
        <div className="bg-green-50 border border-green-200 p-3 rounded">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-green-800">Discount Applied ✓</p>
              <p className="text-sm text-gray-600 mt-1">Code: {discountInfo.code}</p>
              <p className="text-lg font-bold text-green-700 mt-2">
                Save ₹{discountInfo.discountAmount.toFixed(2)}
              </p>
            </div>
            <button
              onClick={handleRemove}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      )}
      
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
}
