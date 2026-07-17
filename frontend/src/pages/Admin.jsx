import { useEffect, useState } from "react";
import api from "../api/axios";

const emptyForm = { name: "", description: "", price: "", category: "", image: "", stock: "" };

export default function Admin() {
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadProducts = () => api.get("/products", { params: { limit: 100 } }).then(({ data }) => setProducts(data.products));
  const loadOrders = () => api.get("/orders").then(({ data }) => setOrders(data));

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (editingId) {
      await api.put(`/products/${editingId}`, payload);
    } else {
      await api.post("/products", payload);
    }
    setForm(emptyForm);
    setEditingId(null);
    loadProducts();
  };

  const handleEdit = (p) => {
    setEditingId(p._id);
    setForm({ name: p.name, description: p.description, price: p.price, category: p.category, image: p.image, stock: p.stock });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  const handleStatusChange = async (orderId, status) => {
    await api.put(`/orders/${orderId}/status`, { status });
    loadOrders();
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl mb-6">Admin dashboard</h1>

      <div className="flex gap-2 mb-8">
        {["products", "orders"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-full text-sm border capitalize ${
              tab === t ? "bg-pine text-white border-pine" : "border-line hover:border-pine"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "products" && (
        <div className="grid md:grid-cols-[320px_1fr] gap-8">
          <form onSubmit={handleSubmit} className="space-y-3 border border-line rounded-lg p-4 h-fit">
            <h2 className="font-display text-lg mb-2">{editingId ? "Edit product" : "New product"}</h2>
            <input name="name" placeholder="Name" required value={form.name} onChange={handleChange}
              className="w-full border border-line rounded px-3 py-2 text-sm" />
            <textarea name="description" placeholder="Description" required value={form.description} onChange={handleChange}
              className="w-full border border-line rounded px-3 py-2 text-sm" rows={3} />
            <input name="category" placeholder="Category" required value={form.category} onChange={handleChange}
              className="w-full border border-line rounded px-3 py-2 text-sm" />
            <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange}
              className="w-full border border-line rounded px-3 py-2 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input name="price" type="number" step="0.01" placeholder="Price" required value={form.price} onChange={handleChange}
                className="w-full border border-line rounded px-3 py-2 text-sm" />
              <input name="stock" type="number" placeholder="Stock" required value={form.stock} onChange={handleChange}
                className="w-full border border-line rounded px-3 py-2 text-sm" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-pine text-white px-4 py-2 rounded-full text-sm font-medium">
                {editingId ? "Save changes" : "Add product"}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}
                  className="px-4 py-2 rounded-full text-sm border border-line">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="divide-y divide-line border-y border-line">
            {products.map((p) => (
              <div key={p._id} className="flex items-center gap-4 py-3">
                <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded border border-line" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-xs text-moss">${p.price.toFixed(2)} &middot; {p.stock} in stock</p>
                </div>
                <button onClick={() => handleEdit(p)} className="text-sm text-pine underline">Edit</button>
                <button onClick={() => handleDelete(p._id)} className="text-sm text-clay underline">Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="divide-y divide-line border-y border-line">
          {orders.map((o) => (
            <div key={o._id} className="flex items-center gap-4 py-3">
              <div className="flex-1">
                <p className="font-medium text-sm">#{o._id.slice(-8)} &middot; {o.user?.name}</p>
                <p className="text-xs text-moss">${o.totalPrice.toFixed(2)} &middot; {new Date(o.createdAt).toLocaleDateString()}</p>
              </div>
              <select
                value={o.status}
                onChange={(e) => handleStatusChange(o._id, e.target.value)}
                className="border border-line rounded px-2 py-1 text-sm capitalize"
              >
                {["pending", "paid", "shipped", "delivered", "cancelled"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
