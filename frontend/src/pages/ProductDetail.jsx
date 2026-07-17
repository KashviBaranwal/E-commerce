import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
  }, [id]);

  if (!product) return <div className="max-w-6xl mx-auto px-5 py-10 text-moss">Loading&hellip;</div>;

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-10 grid md:grid-cols-2 gap-10">
      <div className="aspect-square rounded-lg overflow-hidden bg-line/40 border border-line">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-moss mb-2">{product.category}</p>
        <h1 className="font-display text-3xl mb-3">{product.name}</h1>
        <p className="text-2xl font-semibold mb-4">${product.price.toFixed(2)}</p>
        <p className="text-ink/80 leading-relaxed mb-6">{product.description}</p>

        <p className="text-sm mb-4">
          {product.stock === 0 ? (
            <span className="text-clay">Currently sold out</span>
          ) : (
            <span className="text-moss">{product.stock} in stock</span>
          )}
        </p>

        {product.stock > 0 && (
          <div className="flex items-center gap-3 mb-6">
            <label htmlFor="qty" className="text-sm">Qty</label>
            <select
              id="qty"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border border-line rounded px-3 py-1.5"
            >
              {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className="bg-pine text-white px-6 py-3 rounded-full font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-pine/90 transition-colors"
          >
            {added ? "Added ✓" : "Add to cart"}
          </button>
          <button
            onClick={() => navigate("/cart")}
            className="border border-line px-6 py-3 rounded-full font-medium hover:border-pine transition-colors"
          >
            View cart
          </button>
        </div>
      </div>
    </div>
  );
}
