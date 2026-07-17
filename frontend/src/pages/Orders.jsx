import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const STATUS_STYLES = {
  pending: "text-gold border-gold",
  paid: "text-pine border-pine",
  shipped: "text-moss border-moss",
  delivered: "text-pine border-pine",
  cancelled: "text-clay border-clay",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/my").then(({ data }) => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="max-w-3xl mx-auto px-5 py-10 text-moss">Loading orders&hellip;</div>;

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-16 text-center">
        <h1 className="font-display text-3xl mb-3">No orders yet</h1>
        <Link to="/" className="bg-pine text-white px-6 py-3 rounded-full font-medium">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl mb-6">Your orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order._id}
            to={`/orders/${order._id}`}
            className="block border border-line rounded-lg p-4 hover:border-pine transition-colors"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Order #{order._id.slice(-8)}</span>
              <span className={`text-xs border rounded-full px-2 py-0.5 capitalize ${STATUS_STYLES[order.status]}`}>
                {order.status}
              </span>
            </div>
            <p className="text-sm text-moss">
              {new Date(order.createdAt).toLocaleDateString()} &middot; {order.items.length} item(s) &middot; ${order.totalPrice.toFixed(2)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
