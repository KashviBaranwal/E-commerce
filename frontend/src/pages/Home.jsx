import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard.jsx";

const CATEGORIES = ["All", "Electronics", "Home", "Apparel"];

export default function Home() {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  const [category, setCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const params = {};
        if (keyword) params.keyword = keyword;
        if (category !== "All") params.category = category;
        const { data } = await api.get("/products", { params });
        setProducts(data.products);
      } catch (err) {
        setError("Couldn't load products. Is the backend server running?");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, category]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="mb-8">
        <p className="text-clay text-sm font-medium tracking-wide uppercase mb-2">
          Fresh stock, weekly
        </p>
        <h1 className="font-display text-4xl text-ink mb-2">
          {keyword ? `Results for "${keyword}"` : "Everyday goods, well made"}
        </h1>
        <p className="text-moss max-w-xl">
          A small general store for things worth keeping. Browse the shelves below.
        </p>
      </div>

      <div className="flex gap-2 mb-8 flex-wrap">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
              category === c
                ? "bg-pine text-white border-pine"
                : "border-line text-ink hover:border-pine"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && <p className="text-moss">Loading the shelves&hellip;</p>}
      {error && (
        <p className="text-clay border border-clay rounded-md p-4 bg-clay/5">{error}</p>
      )}
      {!loading && !error && products.length === 0 && (
        <p className="text-moss">Nothing here yet &mdash; try a different search or category.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
