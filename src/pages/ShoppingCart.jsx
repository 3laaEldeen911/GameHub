import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./ShoppingCart.css";

/* ─── Seeded demo games loader ───────────────────────────── */
function useDemoGames() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.freetogame.com/api/games?sort-by=popularity")
      .then((r) => r.json())
      .then((data) => {
        setGames(data.slice(0, 20));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return { games, loading };
}

/* ─── Cart Item Row ──────────────────────────────────────── */
function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeItem } = useCart();

  return (
    <div className="cart-item">
      <div className="cart-item-img-wrap">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="cart-item-info">
        <h3 className="cart-item-title">{item.title}</h3>
        <div className="cart-item-qty-row">
          <button
            className="cart-qty-btn"
            onClick={() => decreaseQty(item.id)}
            aria-label="Decrease quantity"
          >
            <FiMinus />
          </button>
          <span className="cart-item-qty">{item.quantity}</span>
          <button
            className="cart-qty-btn"
            onClick={() => increaseQty(item.id)}
            aria-label="Increase quantity"
          >
            <FiPlus />
          </button>
        </div>
      </div>
      <div className="cart-item-right">
        <button
          className="cart-remove-btn"
          onClick={() => removeItem(item.id)}
          aria-label="Remove item"
        >
          <FiTrash2 />
        </button>
        <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </div>
  );
}

/* ─── Order Summary ──────────────────────────────────────── */
function OrderSummary({ subtotal, discount, total }) {
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const navigate = useNavigate();

  const handlePromo = () => {
    if (promo.trim()) setPromoApplied(true);
  };

  return (
    <div className="order-summary">
      <h2 className="order-summary-title">Order Summary</h2>

      <div className="order-summary-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="order-summary-row">
        <span>Discount</span>
        <span className="order-discount">
          {promoApplied ? "-$5.00" : "$0.00"}
        </span>
      </div>

      <div className="order-summary-divider" />

      <label className="order-promo-label">Discount Code</label>
      <div className="order-promo-wrap">
        <input
          type="text"
          className="order-promo-input"
          placeholder="Enter promo code"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
        />
        <button className="order-promo-btn" onClick={handlePromo}>
          Apply
        </button>
      </div>
      {promoApplied && (
        <p className="order-promo-success">Promo code applied! -$5.00</p>
      )}

      <div className="order-summary-divider" />

      <div className="order-summary-row order-total-row">
        <span>Total</span>
        <span>${(total - (promoApplied ? 5 : 0)).toFixed(2)}</span>
      </div>

      <button
        className="order-checkout-btn"
        onClick={() => navigate("/checkout")}
      >
        Proceed To Checkout
      </button>
      <Link to="/browse" className="order-continue-btn">
        Continue Shopping
      </Link>
    </div>
  );
}

/* ─── Empty Cart ─────────────────────────────────────────── */
function EmptyCart({ games, loading }) {
  const { addItem } = useCart();

  const addDemoItem = (g) => {
    addItem({
      id: g.id,
      title: g.title,
      image: g.thumbnail,
      price: parseFloat((Math.random() * 50 + 5).toFixed(2)),
    });
  };

  return (
    <div className="cart-empty">
      <FiShoppingBag className="cart-empty-icon" />
      <h2>Your cart is empty</h2>
      <p>Looks like you haven&apos;t added any games yet.</p>
      <Link to="/browse" className="cart-empty-browse-btn">
        Browse Games
      </Link>

      {/* Suggested games from API */}
      <div className="cart-suggestions">
        <h3 className="cart-suggestions-title">Popular Games You Might Like</h3>
        {loading ? (
          <p className="cart-loading">Loading suggestions…</p>
        ) : (
          <div className="cart-suggestions-grid">
            {games.slice(0, 8).map((g) => (
              <div key={g.id} className="cart-suggestion-card">
                <img src={g.thumbnail} alt={g.title} />
                <div className="cart-suggestion-info">
                  <p className="cart-suggestion-title">{g.title}</p>
                  <p className="cart-suggestion-price">
                    ${(Math.random() * 50 + 5).toFixed(2)}
                  </p>
                  <button
                    className="cart-suggestion-add-btn"
                    onClick={() => addDemoItem(g)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Main Cart Page ─────────────────────────────────────── */
export default function ShoppingCart() {
  const { items, subtotal, discount, total, itemCount } = useCart();
  const { games, loading } = useDemoGames();

  return (
    <div className="cart-page">
      <Navbar />

      <main className="cart-main">
        <div className="cart-container">
          {/* Header */}
          <div className="cart-header">
            <h1 className="cart-title">Shopping Cart</h1>
            <p className="cart-subtitle">
              You have{" "}
              <span className="cart-count-highlight">{itemCount}</span>{" "}
              {itemCount === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          {items.length === 0 ? (
            <EmptyCart games={games} loading={loading} />
          ) : (
            <div className="cart-layout">
              {/* ── Cart Items ── */}
              <div className="cart-items-panel">
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>

              {/* ── Order Summary ── */}
              <OrderSummary
                subtotal={subtotal}
                discount={discount}
                total={total}
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
