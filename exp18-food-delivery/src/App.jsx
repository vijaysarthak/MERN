import { useEffect, useMemo, useState } from "react";
import { menuItems } from "./data/menu";
import MenuCard from "./components/MenuCard";
import Cart from "./components/Cart";
import "./App.css";

const categories = ["All", ...new Set(menuItems.map(item => item.category))];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("food-cart")) || []; }
    catch { return []; }
  });
  const [customer, setCustomer] = useState({ name: "", address: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("food-cart", JSON.stringify(cart));
  }, [cart]);

  const filtered = useMemo(() => menuItems.filter(item => {
    const matchesText = item.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || item.category === category;
    return matchesText && matchesCategory;
  }), [query, category]);

  function addItem(item) {
    setCart(current => {
      const found = current.find(entry => entry.id === item.id);
      return found
        ? current.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry)
        : [...current, { ...item, quantity: 1 }];
    });
    setMessage("");
  }

  function changeQty(id, amount) {
    setCart(current => current
      .map(entry => entry.id === id ? { ...entry, quantity: entry.quantity + amount } : entry)
      .filter(entry => entry.quantity > 0));
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cart.length ? (subtotal >= 499 ? 0 : 40) : 0;
  const total = subtotal + deliveryFee;

  function placeOrder(event) {
    event.preventDefault();
    if (!customer.name.trim() || !customer.address.trim()) {
      setMessage("Enter your name and delivery address.");
      return;
    }
    if (!cart.length) { setMessage("Add at least one item before checkout."); return; }
    setMessage(`Demo order placed for ${customer.name.trim()}. Payable amount: ₹${total.toFixed(2)}.`);
    setCart([]);
  }

  return (
    <div className="app">
      <header className="topbar"><div><span className="brand-mark">F</span>
        <strong>FoodDash</strong></div><span>Fresh food, delivered simply</span></header>
      <main className="layout">
        <section className="catalog">
          <p className="eyebrow">GOOD FOOD, GOOD MOOD</p>
          <h1>Explore the menu</h1>
          <input className="search" value={query}
            onChange={e => setQuery(e.target.value)} placeholder="Search dishes..." />
          <div className="categories">
            {categories.map(c => <button key={c} className={category === c ? "active" : ""}
              onClick={() => setCategory(c)}>{c}</button>)}
          </div>
          <div className="menu-grid">
            {filtered.map(item => <MenuCard key={item.id} item={item} onAdd={addItem} />)}
          </div>
          {filtered.length === 0 && <p>No dishes match your search.</p>}
        </section>
        <section className="checkout-column">
          <Cart items={cart} onChangeQty={changeQty}
            onRemove={id => setCart(current => current.filter(x => x.id !== id))}
            subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
          <form className="customer-form" onSubmit={placeOrder}>
            <h2>Delivery details</h2>
            <input value={customer.name} placeholder="Full name"
              onChange={e => setCustomer({ ...customer, name: e.target.value })} />
            <textarea value={customer.address} placeholder="Delivery address"
              onChange={e => setCustomer({ ...customer, address: e.target.value })} />
            <button type="submit" className="checkout">Place demo order</button>
            {message && <p role="status">{message}</p>}
          </form>
        </section>
      </main>
    </div>
  );
}
