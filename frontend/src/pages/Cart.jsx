import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Cart() {
  const { items, updateQty, removeItem, itemsPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(user ? "/checkout" : "/login?redirect=/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <h1 className="font-display text-3xl mb-3">Your cart is empty</h1>
        <p className="text-moss mb-6">Nothing added yet &mdash; go find something good.</p>
        <Link to="/" className="bg-pine text-white px-6 py-3 rounded-full font-medium">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl mb-6">Your cart</h1>

      <div className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <div key={item.product} className="flex items-center gap-4 py-4">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded border border-line" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-moss">${item.price.toFixed(2)} each</p>
            </div>
            <select
              value={item.qty}
              onChange={(e) => updateQty(item.product, Number(e.target.value))}
              className="border border-line rounded px-2 py-1"
            >
              {Array.from({ length: Math.min(item.stock || 10, 10) }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <p className="w-20 text-right font-medium">${(item.price * item.qty).toFixed(2)}</p>
            <button
              onClick={() => removeItem(item.product)}
              className="text-clay text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-6">
        <div className="w-full sm:w-72">
          <div className="flex justify-between mb-2">
            <span className="text-moss">Subtotal</span>
            <span className="font-semibold">${itemsPrice.toFixed(2)}</span>
          </div>
          <p className="text-xs text-moss mb-4">Shipping and tax calculated at checkout.</p>
          <button
            onClick={handleCheckout}
            className="w-full bg-pine text-white py-3 rounded-full font-medium hover:bg-pine/90 transition-colors"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
