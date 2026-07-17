const Stripe = require("stripe");
const Order = require("../models/Order");

const stripeKey = process.env.STRIPE_SECRET_KEY || "";
const useStripe = stripeKey && !stripeKey.includes("xxxxxxxx") && !stripeKey.startsWith("sk_test_xxxxxxxxx");
const stripe = useStripe ? new Stripe(stripeKey) : null;

// @route POST /api/payments/create-checkout-session
// Creates a Stripe Checkout Session for an existing (unpaid) order
const createCheckoutSession = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (!useStripe) {
      // Local fallback for demo mode when Stripe is not configured.
      order.isPaid = true;
      order.paidAt = new Date();
      order.status = "paid";
      await order.save();

      return res.json({ url: `${process.env.CLIENT_URL}/orders/${order._id}?success=true` });
    }

    const line_items = order.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items,
      success_url: `${process.env.CLIENT_URL}/orders/${order._id}?success=true`,
      cancel_url: `${process.env.CLIENT_URL}/orders/${order._id}?canceled=true`,
      metadata: { orderId: order._id.toString() },
    });

    order.stripeSessionId = session.id;
    await order.save();

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route POST /api/payments/webhook
// Stripe calls this endpoint directly to confirm payment completion.
// Must be mounted with express.raw({type: "application/json"}) in server.js
const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    const order = await Order.findById(orderId);
    if (order) {
      order.isPaid = true;
      order.paidAt = new Date();
      order.status = "paid";
      await order.save();
    }
  }

  res.json({ received: true });
};

module.exports = { createCheckoutSession, stripeWebhook };
