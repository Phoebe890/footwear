import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CartManagement = () => {
  const [carts, setCarts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCart, setSelectedCart] = useState(null);

  useEffect(() => {
    fetchCarts();
    fetchStats();
  }, []);

  const fetchCarts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/carts');
      setCarts(response.data);
    } catch (error) {
      toast.error('Error fetching carts');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/carts/stats');
      setStats(response.data);
    } catch (error) {
      toast.error('Error fetching cart statistics');
    }
  };

  const handleUpdateQuantity = async (userId, itemId, newQuantity) => {
    try {
      const response = await axios.put(`/api/admin/carts/user/${userId}/items/${itemId}`, {
        quantity: newQuantity
      });
      setCarts(carts.map(cart => 
        cart.user._id === userId ? response.data : cart
      ));
      toast.success('Cart updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error updating cart');
    }
  };

  const handleRemoveItem = async (userId, itemId) => {
    try {
      const response = await axios.delete(`/api/admin/carts/user/${userId}/items/${itemId}`);
      setCarts(carts.map(cart => 
        cart.user._id === userId ? response.data : cart
      ));
      toast.success('Item removed successfully');
    } catch (error) {
      toast.error('Error removing item');
    }
  };

  const handleClearCart = async (userId) => {
    if (window.confirm('Are you sure you want to clear this user\'s cart?')) {
      try {
        const response = await axios.delete(`/api/admin/carts/user/${userId}/clear`);
        setCarts(carts.map(cart => 
          cart.user._id === userId ? response.data : cart
        ));
        toast.success('Cart cleared successfully');
      } catch (error) {
        toast.error('Error clearing cart');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Cart Management</h1>

      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900">Total Carts</h3>
            <p className="mt-2 text-3xl font-bold text-blue-600">{stats.totalCarts}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900">Total Items</h3>
            <p className="mt-2 text-3xl font-bold text-blue-600">{stats.totalItems}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900">Total Value</h3>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              ₦{stats.totalValue.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* Carts List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <ul className="divide-y divide-gray-200">
          {carts.map((cart) => (
            <li key={cart._id} className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {cart.user.name} ({cart.user.email})
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Created: {new Date(cart.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleClearCart(cart.user._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Clear Cart
                </button>
              </div>

              {/* Cart Items */}
              <div className="mt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Items</h4>
                <div className="space-y-4">
                  {cart.items.map((item) => (
                    <div key={item._id} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-12 w-12 object-cover rounded"
                        />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-gray-900">
                            {item.product.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            Size: {item.size} | Color: {item.color}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <button
                            onClick={() => handleUpdateQuantity(cart.user._id, item._id, Math.max(1, item.quantity - 1))}
                            className="text-gray-500 hover:text-gray-700"
                          >
                            -
                          </button>
                          <span className="mx-2">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(cart.user._id, item._id, item.quantity + 1)}
                            className="text-gray-500 hover:text-gray-700"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-sm font-medium text-gray-900">
                          ₦{(item.price * item.quantity).toLocaleString()}
                        </p>
                        <button
                          onClick={() => handleRemoveItem(cart.user._id, item._id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cart Total */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between">
                  <span className="text-lg font-medium text-gray-900">Total</span>
                  <span className="text-lg font-medium text-gray-900">
                    ₦{cart.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CartManagement; 