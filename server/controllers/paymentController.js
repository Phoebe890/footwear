const Flutterwave = require('flutterwave-node-v3');
const Order = require('../models/Order');
const User = require('../models/User');

// Initialize Flutterwave
const flw = new Flutterwave(
  process.env.FLW_PUBLIC_KEY,
  process.env.FLW_SECRET_KEY
);

// Initialize payment
exports.initializePayment = async (req, res) => {
  try {
    const { orderId } = req.body;
    
    // Get order details
    const order = await Order.findOne({ _id: orderId, user: req.user.id })
      .populate('user', 'email name');
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.paymentInfo.status === 'completed') {
      return res.status(400).json({ message: 'Order has already been paid for' });
    }

    // Create payment payload
    const payload = {
      tx_ref: `ORDER-${order._id}-${Date.now()}`,
      amount: order.totalAmount,
      currency: "NGN",
      redirect_url: `${process.env.FRONTEND_URL}/payment/callback`,
      customer: {
        email: order.user.email,
        name: order.user.name,
      },
      meta: {
        orderId: order._id,
        userId: req.user.id
      },
      customizations: {
        title: "Iced Footwear Payment",
        description: `Payment for order ${order._id}`,
        logo: "https://icedfootwear.com/logo.png"
      }
    };

    // Initialize transaction
    const response = await flw.Charge.card(payload);
    
    res.json({
      status: 'success',
      message: 'Payment initialized',
      data: {
        authorization_url: response.data.link,
        reference: payload.tx_ref
      }
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error initializing payment',
      error: error.message
    });
  }
};

// Verify payment
exports.verifyPayment = async (req, res) => {
  try {
    const { transaction_id, tx_ref } = req.query;

    // Verify transaction
    const response = await flw.Transaction.verify({ id: transaction_id });

    if (response.data.status === "successful") {
      const orderId = response.data.meta.orderId;

      // Update order payment status
      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      order.paymentInfo.status = 'completed';
      order.paymentInfo.transactionId = transaction_id;
      order.status = 'processing';
      await order.save();

      res.json({
        status: 'success',
        message: 'Payment verified successfully',
        data: {
          orderId: order._id,
          amount: response.data.amount,
          status: 'completed'
        }
      });
    } else {
      // Payment failed
      const orderId = response.data.meta.orderId;
      const order = await Order.findById(orderId);
      if (order) {
        order.paymentInfo.status = 'failed';
        order.paymentInfo.transactionId = transaction_id;
        await order.save();
      }

      res.status(400).json({
        status: 'failed',
        message: 'Payment verification failed',
        data: {
          orderId: orderId,
          status: 'failed'
        }
      });
    }
  } catch (error) {
    res.status(500).json({
      message: 'Error verifying payment',
      error: error.message
    });
  }
};

// Get payment status
exports.getPaymentStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await Order.findOne({
      _id: orderId,
      user: req.user.id
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      status: 'success',
      data: {
        orderId: order._id,
        paymentStatus: order.paymentInfo.status,
        transactionId: order.paymentInfo.transactionId
      }
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching payment status',
      error: error.message
    });
  }
}; 