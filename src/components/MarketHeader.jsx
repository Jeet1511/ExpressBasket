import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBasket,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';

export default function MarketHeader() {
  const [open, setOpen] = useState(false);
  const { getCartCount } = useCart();
  const { user } = useUser();
  const { theme, toggleTheme } = useTheme();
  return (
    <header
      id="market-header"
      className="market-nav"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      <div className="market-bar">
        <Link className="grocer" to="/">
          <ShoppingBasket size={30} strokeWidth={2.35} />
          ExpressBasket
        </Link>
        <nav
          aria-label="Shopping"
          id="market-links"
          className={open ? 'expanded' : ''}
        >
          <Link to="/store">Shop all</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/gamification">Rewards</Link>
          <Link to="/profile">Profile</Link>
          {!user && (
            <Link className="mobile-login" to="/login">
              Log in
            </Link>
          )}
        </nav>
        <div className="market-tools">
          <button type="button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          {!user && (
            <Link to="/login" aria-label="Login">
              <UserRound />
              <span>Log in</span>
            </Link>
          )}
          <Link to="/cart" className="market-cart">
            <ShoppingBag />
            <span>Basket</span> {getCartCount()}
          </Link>
          <button
            className="market-menu"
            type="button"
            aria-controls="market-links"
            aria-expanded={open}
            aria-label="Shopping menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
