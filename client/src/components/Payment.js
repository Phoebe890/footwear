import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const Payment = () => {
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // Check if this is a payment callback
    const urlParams = new URLSearchParams(window.location.search);
    const transactionId = urlParams.get('transaction_id');
    const txRef = urlParams.get('tx_ref');

    if (transactionId && txRef) {
      verifyPayment(transactionId, txRef);
    }
  }, []);

  const initializePayment = async () => {
    try {
      setLoading(true);
      const response = await axios.post('/api/payments/initialize', {
        orderId
      });

      if (response.data.status === 'success') {
        // Redirect to Flutterwave payment page
        window.location.href = response.data.data.authorization_url;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error initializing payment');
    } finally {
      setLoading(false);
    }
  };

  const verifyPayment = async (transactionId, txRef) => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/payments/verify?transaction_id=${transactionId}&tx_ref=${txRef}`);
      
      if (response.data.status === 'success') {
        setPaymentStatus('success');
        toast.success('Payment successful!');
        // Redirect to order confirmation page
        navigate(`/orders/${response.data.data.orderId}`);
      } else {
        setPaymentStatus('failed');
        toast.error('Payment failed. Please try again.');
      }
    } catch (error) {
      setPaymentStatus('failed');
      toast.error(error.response?.data?.message || 'Error verifying payment');
    } finally {
      setLoading(false);
    }
  };

  const checkPaymentStatus = async () => {
    try {
      const response = await axios.get(`/api/payments/status/${orderId}`);
      setPaymentStatus(response.data.data.paymentStatus);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error checking payment status');
    }
  };

  useEffect(() => {
    if (orderId) {
      checkPaymentStatus();
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6">Complete Your Payment</h2>
        
        {paymentStatus === 'completed' ? (
          <div className="text-center">
            <div className="text-green-500 text-5xl mb-4">✓</div>
            <h3 className="text-xl font-semibold mb-2">Payment Successful!</h3>
            <p className="text-gray-600 mb-4">Your order has been confirmed.</p>
            <button
              onClick={() => navigate(`/orders/${orderId}`)}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              View Order
            </button>
          </div>
        ) : paymentStatus === 'failed' ? (
          <div className="text-center">
            <div className="text-red-500 text-5xl mb-4">✕</div>
            <h3 className="text-xl font-semibold mb-2">Payment Failed</h3>
            <p className="text-gray-600 mb-4">Please try again or contact support.</p>
            <button
              onClick={initializePayment}
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-600 mb-6">Click the button below to proceed with payment.</p>
            <button
              onClick={initializePayment}
              disabled={loading}
              className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment; 