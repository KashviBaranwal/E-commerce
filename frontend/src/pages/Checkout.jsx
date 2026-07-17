import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext.jsx";

export default function Checkout() {
  const { items, itemsPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ address: "", city: "", postalCode: "", country: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Number((itemsPrice * 0.08).toFixed(2));
  const total = itemsPrice + shippingPrice + taxPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const orderPayload = {
        items: items.map((i) => ({ product: i.product, qty: i.qty })),
        shippingAddress: address,
      };
      const { data: order } = await api.post("/orders", orderPayload);

      const { data: session } = await api.post("/payments/create-checkout-session", {
        orderId: order._id,
      });

      clearCart();
      window.location.href = session.url; // redirect to Stripe Checkout
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-5 py-10 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="font-display text-3xl mb-6">Shipping details</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Street address</label>
            <input name="address" required value={address.address} onChange={handleChange}
              className="w-full border border-line rounded px-3 py-2" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">City</label>
              <input name="city" required value={address.city} onChange={handleChange}
                className="w-full border border-line rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm mb-1">Postal code</label>
              <input name="postalCode" required value={address.postalCode} onChange={handleChange}
                className="w-full border border-line rounded px-3 py-2" />
            </div>
          </div>
          <div>
            <label className="block text-sm mb-1">Country</label>
            <input name="country" required value={address.country} onChange={handleChange}
              className="w-full border border-line rounded px-3 py-2" />
          </div>
          {error && <p className="text-clay text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading || items.length === 0}
            className="w-full bg-pine text-white py-3 rounded-full font-medium disabled:opacity-50"
          >
            {loading ? "Redirecting to payment..." : "Continue to payment"}
          </button>
        </form>
      </div>

      <div>
        <h2 className="font-display text-xl mb-4">Order summary</h2>
        <div className="border border-line rounded-lg p-4 space-y-2">
          {items.map((i) => (
            <div key={i.product} className="flex justify-between text-sm">
              <span>{i.name} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-line pt-2 flex justify-between text-sm">
            <span>Shipping</span>
            <span>{shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Tax</span>
            <span>${taxPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold pt-2 border-t border-line">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
        <p className="text-xs text-moss mt-3">
          You'll be redirected to Stripe Checkout to enter payment details securely.
        </p>
      </div>
    </div>
  );
}
