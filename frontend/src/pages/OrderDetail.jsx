import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import api from "../api/axios";

export default function OrderDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then(({ data }) => setOrder(data));
  }, [id]);

  if (!order) return <div className="max-w-3xl mx-auto px-5 py-10 text-moss">Loading&hellip;</div>;

  const success = searchParams.get("success");
  const canceled = searchParams.get("canceled");

  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      {success && (
        <div className="bg-pine/10 border border-pine text-pine rounded-lg p-4 mb-6">
          Payment received &mdash; thank you! Your order is being prepared.
        </div>
      )}
      {canceled && (
        <div className="bg-clay/10 border border-clay text-clay rounded-lg p-4 mb-6">
          Payment was canceled. You can retry checkout any time from your cart.
        </div>
      )}

      <h1 className="font-display text-3xl mb-1">Order #{order._id.slice(-8)}</h1>
      <p className="text-moss mb-6 capitalize">Status: {order.status}</p>

      <div className="border border-line rounded-lg divide-y divide-line mb-6">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 p-4">
            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded border border-line" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-moss">Qty {item.qty} &middot; ${item.price.toFixed(2)} each</p>
            </div>
            <p className="font-medium">${(item.price * item.qty).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <h2 className="font-display text-lg mb-2">Shipping to</h2>
          <p className="text-sm text-ink/80">
            {order.shippingAddress.address}<br />
            {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
            {order.shippingAddress.country}
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg mb-2">Total</h2>
          <div className="text-sm space-y-1">
            <div className="flex justify-between"><span>Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>${order.shippingPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
            <div className="flex justify-between font-semibold border-t border-line pt-1">
              <span>Total</span><span>${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
