'use client';

import { useState } from 'react';
import { createOrder } from '@/lib/api';

export default function CheckoutForm({ bookId, price, stock }: { bookId: number, price: number, stock: number }) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity > stock) {
      setMessage({ type: 'error', text: `Only ${stock} copies available.` });
      return;
    }
    
    setLoading(true);
    setMessage(null);
    
    try {
      const order = await createOrder(bookId, quantity);
      setMessage({ type: 'success', text: `Successfully ordered ${order.quantity} copies! Total: $${order.total_price.toFixed(2)}` });
      // Reset form but stay on page so user can read success message. 
      // Next.js will eventually need to refresh data to show updated stock.
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Failed to complete purchase.' });
    } finally {
      setLoading(false);
    }
  };

  if (stock <= 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
        <p className="text-gray-500 font-medium text-lg">Currently Out of Stock</p>
        <p className="text-sm text-gray-400 mt-2">Check back later for availability.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 shadow-xl shadow-indigo-100/20 rounded-3xl p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Purchase</h3>
      
      <form onSubmit={handlePurchase}>
        <div className="mb-6">
          <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">
            Quantity
          </label>
          <div className="flex items-center space-x-4">
            <input
              type="number"
              id="quantity"
              min="1"
              max={stock}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="block w-24 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg text-center"
            />
            <span className="text-gray-500 font-medium">copies</span>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            {stock} available in stock
          </p>
        </div>

        <div className="border-t border-gray-100 pt-6 mb-8 flex justify-between items-center">
          <span className="text-gray-600 font-medium">Total</span>
          <span className="text-3xl font-bold text-gray-900">${(price * quantity).toFixed(2)}</span>
        </div>

        <button
          type="submit"
          disabled={loading || stock <= 0}
          className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg transition-all duration-300 flex justify-center items-center ${
            loading 
              ? 'bg-indigo-400 cursor-not-allowed shadow-indigo-200' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-300 hover:-translate-y-1'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            'Buy Now'
          )}
        </button>

        {message && (
          <div className={`mt-6 p-4 rounded-xl font-medium ${
            message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
}
