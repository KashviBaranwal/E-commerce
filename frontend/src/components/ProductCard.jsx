import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group block border border-line rounded-lg overflow-hidden bg-white/50 hover:border-pine transition-colors"
    >
      <div className="aspect-square overflow-hidden bg-line/40">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-moss mb-1">{product.category}</p>
        <h3 className="font-display text-lg leading-snug mb-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="font-semibold text-ink">${product.price.toFixed(2)}</span>
          {product.stock === 0 ? (
            <span className="text-xs text-clay border border-clay rounded-full px-2 py-0.5">
              Sold out
            </span>
          ) : lowStock ? (
            <span className="text-xs text-gold border border-gold rounded-full px-2 py-0.5">
              {product.stock} left
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
