const Razorpay = require('razorpay');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const PaymentController = {
  createOrder: async (req, res) => {
    const { amount, currency, country } = req.body;

    if (country === 'India') {
      // Razorpay Logic
      const razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
      });

      const options = {
        amount: amount * 100, // in paise
        currency: 'INR',
        receipt: `receipt_${Date.now()}`
      };

      try {
        const order = await razorpay.orders.create(options);
        return res.json({ gateway: 'razorpay', order });
      } catch (err) {
        return res.status(500).json({ error: err.message });
      }
    } else {
      // Stripe Logic
      try {
        const session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: [{
            price_data: {
              currency: currency || 'usd',
              product_data: { name: 'Interview Trainer Subscription' },
              unit_amount: amount * 100,
            },
            quantity: 1,
          }],
          mode: 'payment',
          success_url: `${req.headers.origin}/success`,
          cancel_url: `${req.headers.origin}/cancel`,
        });
        return res.json({ gateway: 'stripe', url: session.url });
      } catch (err) {
        return res.status(500).json({ error: err.message });
      }
    }
  }
};

module.exports = PaymentController;
