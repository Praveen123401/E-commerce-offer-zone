import React, { useEffect, useState } from 'react';
import { getFeaturedOffers, getActiveOffers } from '../lib/api-advanced';

export default function OffersSection() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const response = await getFeaturedOffers();
        setOffers(response.data.data || []);
      } catch (error) {
        console.error('Error fetching offers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  const getDiscountLabel = (offer) => {
    if (offer.discountType === 'percentage') {
      return `${offer.discountValue}% OFF`;
    } else if (offer.discountType === 'fixed') {
      return `₹${offer.discountValue} OFF`;
    } else if (offer.discountType === 'freeShipping') {
      return 'FREE SHIPPING';
    }
    return 'SPECIAL OFFER';
  };

  if (loading) return <div className="text-center py-8">Loading offers...</div>;

  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold mb-8">Featured Offers</h2>
      
      {offers.length === 0 ? (
        <p className="text-gray-600 text-center py-8">No active offers at the moment</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map(offer => (
            <div
              key={offer._id}
              className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
              style={{
                backgroundImage: `url(${offer.bannerImage || 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop'})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '250px'
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                <div>
                  <span className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {getDiscountLabel(offer)}
                  </span>
                  <h3 className="text-xl font-bold mt-3">{offer.title}</h3>
                  {offer.description && (
                    <p className="text-sm mt-2 opacity-90">{offer.description}</p>
                  )}
                </div>
                
                <div>
                  <p className="text-xs opacity-75 mb-2">
                    Valid until {new Date(offer.endDate).toLocaleDateString('en-IN')}
                  </p>
                  <button className="bg-white text-gray-900 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition">
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
