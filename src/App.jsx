import { createContext, useContext, useState } from "react";

const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (product) =>
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      return exists
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }];
    });

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

const PRODUCTS = [
  { id: 1, name: "React Handbook", price: 499 },
  { id: 2, name: "JS Deep Dive", price: 349 },
  { id: 3, name: "Node.js Mastery", price: 599 },
  { id: 4, name: "TypeScript Guide", price: 449 },
];

function Navbar() {
  const { totalItems, totalPrice } = useContext(CartContext);
  const s = {
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 16px",
      background: "#111",
      borderRadius: "8px 8px 0 0",
    },
    logo: { fontSize: 14, fontWeight: 700, color: "#fff" },
    cart: { display: "flex", alignItems: "center", gap: 8 },
    badge: {
      background: "#2a9d8f",
      color: "#fff",
      borderRadius: "50%",
      width: 20,
      height: 20,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 11,
      fontWeight: 700,
    },
    price: { fontSize: 12, color: "#aaa" },
  };
  return (
    <div style={s.nav}>
      <span style={s.logo}>BookStore</span>
      <div style={s.cart}>
        <span style={s.price}>₹{totalPrice}</span>
        <span style={{ color: "#fff", fontSize: 13 }}>🛒</span>
        {totalItems > 0 && <span style={s.badge}>{totalItems}</span>}
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  const { addItem, cart } = useContext(CartContext);
  const inCart = cart.find((i) => i.id === product.id);
  console.log(inCart);
  const s = {
    card: {
      border: "1px solid #eee",
      borderRadius: 8,
      padding: "12px 14px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    name: { fontSize: 13, fontWeight: 500, margin: "0 0 3px" },
    price: { fontSize: 12, color: "#666", margin: 0 },
    btn: {
      padding: "5px 14px",
      fontSize: 12,
      borderRadius: 6,
      border: "1px solid",
      cursor: "pointer",
      borderColor: inCart ? "#2a9d8f" : "#ddd",
      background: inCart ? "#2a9d8f" : "#fff",
      color: inCart ? "#fff" : "#111",
    },
  };
  return (
    <div style={s.card}>
      <div>
        <p style={s.name}>{product.name}</p>
        <p style={s.price}>
          ₹{product.price}{" "}
          {inCart && (
            <span style={{ color: "#2a9d8f" }}>· {inCart.qty} in cart</span>
          )}
        </p>
      </div>
      <button style={s.btn} onClick={() => addItem(product)}>
        {inCart ? `Add more` : "Add"}
      </button>
    </div>
  );
}

function CartSummary() {
  const { cart, removeItem, totalItems, totalPrice } = useContext(CartContext);
  if (cart.length === 0) return null;
  const s = {
    wrap: {
      marginTop: 12,
      border: "1px solid #eee",
      borderRadius: 8,
      overflow: "hidden",
    },
    head: {
      padding: "10px 14px",
      background: "#f9f9f9",
      fontSize: 12,
      color: "#666",
      fontWeight: 600,
    },
    item: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "9px 14px",
      borderBottom: "1px solid #f5f5f5",
      fontSize: 13,
    },
    del: {
      background: "none",
      border: "none",
      color: "#ccc",
      cursor: "pointer",
      fontSize: 16,
    },
    total: {
      padding: "10px 14px",
      display: "flex",
      justifyContent: "space-between",
      fontSize: 13,
      fontWeight: 600,
      background: "#f9f9f9",
    },
  };
  return (
    <div style={s.wrap}>
      <div style={s.head}>
        Cart · {totalItems} item{totalItems > 1 ? "s" : ""}
      </div>
      {cart.map((item) => (
        <div key={item.id} style={s.item}>
          <span>
            {item.name} × {item.qty}
          </span>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span>₹{item.price * item.qty}</span>
            <button style={s.del} onClick={() => removeItem(item.id)}>
              ×
            </button>
          </div>
        </div>
      ))}
      <div style={s.total}>
        <span>Total</span>
        <span>₹{totalPrice}</span>
      </div>
    </div>
  );
}

export default function CartContext_Demo() {
  const s = {
    page: {
      fontFamily: "monospace",
      maxWidth: 480,
      margin: "40px auto",
      padding: "0 24px",
      color: "#111",
    },
    tag: { fontSize: 12, color: "#aaa", marginBottom: 12 },
    body: {
      border: "1px solid #eee",
      borderTop: "none",
      borderRadius: "0 0 8px 8px",
      padding: "14px",
    },
    grid: { display: "flex", flexDirection: "column", gap: 8 },
  };
  return (
    <div style={s.page}>
      <p style={s.tag}>B5 · P4 — Cart Count in Navbar via Context</p>
      <CartProvider>
        <Navbar />
        <div style={s.body}>
          <div style={s.grid}>
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <CartSummary />
        </div>
      </CartProvider>
    </div>
  );
}
