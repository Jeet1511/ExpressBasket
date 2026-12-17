import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useUser } from '../context/UserContext.jsx';
import { Gamepad2, Sun, Moon, Gift, Menu, X, LayoutGrid, ShoppingBag, ShoppingCart, UserRound, LogIn } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeMenuOnEscape(event) {
    if (event.key === 'Escape' && mobileMenuOpen) {
      setMobileMenuOpen(false);
      menuButton.current?.focus();
    }
  }
  const [themeAnimation, setThemeAnimation] = useState(null); // 'to-dark' or 'to-light'
  const { getCartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();
  const cartCount = getCartCount();
  const isDark = theme === 'dark';

  // Trigger initial animation on page load based on saved theme
  useEffect(() => {
    // Small delay to ensure the page has rendered first
    const timer = setTimeout(() => {
      const animation = isDark ? 'to-dark' : 'to-light';
      setThemeAnimation(animation);

      // Clear animation after it completes
      setTimeout(() => {
        setThemeAnimation(null);
      }, 3000);
    }, 300);

    return () => clearTimeout(timer);
  }, []); // Only run once on mount

  // Handle theme toggle with animation
  const handleThemeToggle = useCallback(() => {
    const newAnimation = isDark ? 'to-light' : 'to-dark';
    setThemeAnimation(newAnimation);
    toggleTheme();

    // Clear animation after it completes
    setTimeout(() => {
      setThemeAnimation(null);
    }, 3000);
  }, [isDark, toggleTheme]);

  return (
    <>
      {/* Screen-wide Theme Transition Animation */}
      {themeAnimation && (
        <div className={`theme-transition-overlay ${themeAnimation}`}>
          {themeAnimation === 'to-dark' ? (
            // Shooting Stars for Dark Mode
            <>
              <div className="shooting-star star-1"></div>
              <div className="shooting-star star-2"></div>
              <div className="shooting-star star-3"></div>
              <div className="shooting-star star-4"></div>
              <div className="shooting-star star-5"></div>
              <div className="shooting-star star-6"></div>
              <div className="shooting-star star-7"></div>
              <div className="shooting-star star-8"></div>
              <div className="shooting-star star-9"></div>
              <div className="shooting-star star-10"></div>
              <div className="shooting-star star-11"></div>
              <div className="shooting-star star-12"></div>
              <div className="shooting-star star-13"></div>
              <div className="shooting-star star-14"></div>
              <div className="shooting-star star-15"></div>
              <div className="shooting-star star-16"></div>
            </>
          ) : (
            // Enhanced Sun Animation for Light Mode
            <>
              {/* Core Sun Burst */}
              <div className="sun-burst"></div>

              {/* Rotating Sun Rays */}
              <div className="sun-rays-container">
                <div className="sun-ray ray-1"></div>
                <div className="sun-ray ray-2"></div>
                <div className="sun-ray ray-3"></div>
                <div className="sun-ray ray-4"></div>
                <div className="sun-ray ray-5"></div>
                <div className="sun-ray ray-6"></div>
                <div className="sun-ray ray-7"></div>
                <div className="sun-ray ray-8"></div>
                <div className="sun-ray ray-9"></div>
                <div className="sun-ray ray-10"></div>
                <div className="sun-ray ray-11"></div>
                <div className="sun-ray ray-12"></div>
              </div>

              {/* Heat Waves */}
              <div className="heat-wave wave-1"></div>
              <div className="heat-wave wave-2"></div>
              <div className="heat-wave wave-3"></div>
              <div className="heat-wave wave-4"></div>

              {/* Golden Particles */}
              <div className="sun-particle particle-1"></div>
              <div className="sun-particle particle-2"></div>
              <div className="sun-particle particle-3"></div>
              <div className="sun-particle particle-4"></div>
              <div className="sun-particle particle-5"></div>
              <div className="sun-particle particle-6"></div>
              <div className="sun-particle particle-7"></div>
              <div className="sun-particle particle-8"></div>
              <div className="sun-particle particle-9"></div>
              <div className="sun-particle particle-10"></div>

              {/* Lens Flare Effect */}
              <div className="lens-flare flare-1"></div>
              <div className="lens-flare flare-2"></div>
              <div className="lens-flare flare-3"></div>

              {/* Sparkling Light Effects */}
              <div className="sun-sparkle sparkle-1"></div>
              <div className="sun-sparkle sparkle-2"></div>
              <div className="sun-sparkle sparkle-3"></div>
              <div className="sun-sparkle sparkle-4"></div>
              <div className="sun-sparkle sparkle-5"></div>
            </>
          )}
        </div>
      )}

      <header id="storefront-header" className="header" onKeyDown={closeMenuOnEscape}>
        <div className="storefront-header-shell">
          <div className="storefront-header-row">
            {/* Logo with Animated Rocket */}
            <div className="storefront-brand">
              <Link to="/">
                <span className="rocket-logo" aria-hidden="true">
                  <svg
                    className="rocket-icon"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                  </svg>
                  <span className="rocket-trail"></span>
                </span>
                <span className="logo-text">Express Basket</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav" aria-label="Primary">
              <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Home
              </NavLink>
              <NavLink to="/categories" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Categories
              </NavLink>
              <NavLink to="/store" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Store
              </NavLink>
              <NavLink to="/cart" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Cart
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </NavLink>
              <NavLink to="/gamification" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Gamepad2 size={18} aria-hidden="true" /> Rewards
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Profile
              </NavLink>
              {!user && (
                <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Login
                </NavLink>
              )}
            </nav>

            {/* Premium Orbital Theme Toggle */}
            <button
              type="button"
              className={`orbital-theme-toggle ${isDark ? 'night' : 'day'}`}
              onClick={handleThemeToggle}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              aria-label="Dark mode"
              aria-pressed={isDark}
            >
              <div className="orbital-track">
                <div className="orbital-glow"></div>
                <div className="celestial-orb">
                  <Sun className="orb-sun" />
                  <Moon className="orb-moon" />
                </div>
              </div>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="mobile-menu-btn"
              ref={menuButton}
              aria-expanded={mobileMenuOpen}
              aria-controls="storefront-mobile-nav"
              onClick={() => setMobileMenuOpen(open => !open)}
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
              <span className="menu-text">Menu</span>
            </button>

            {/* Mobile Navigation */}
            <nav id="storefront-mobile-nav" aria-label="Primary" className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
              <NavLink to="/" end onClick={() => setMobileMenuOpen(false)}>
                <svg className="mobile-rocket" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                </svg>
                Home
              </NavLink>
              <NavLink to="/categories" onClick={() => setMobileMenuOpen(false)}>
                <LayoutGrid size={18} aria-hidden="true" /> Categories
              </NavLink>
              <NavLink to="/store" onClick={() => setMobileMenuOpen(false)}>
                <ShoppingBag size={18} aria-hidden="true" /> Store
              </NavLink>
              <NavLink to="/cart" onClick={() => setMobileMenuOpen(false)}>
                <ShoppingCart size={18} aria-hidden="true" /> Cart {cartCount > 0 && `(${cartCount})`}
              </NavLink>
              <NavLink to="/gamification" onClick={() => setMobileMenuOpen(false)}>
                <Gamepad2 size={18} aria-hidden="true" /> Rewards
              </NavLink>
              <NavLink to="/profile" onClick={() => setMobileMenuOpen(false)}>
                <UserRound size={18} aria-hidden="true" /> Profile
              </NavLink>
              {!user && (
                <NavLink to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <LogIn size={18} aria-hidden="true" /> Login
                </NavLink>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Quick shopping links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'bottom-nav-item active' : 'bottom-nav-item'}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span>Home</span>
        </NavLink>
        <NavLink to="/store" className={({ isActive }) => isActive ? 'bottom-nav-item active' : 'bottom-nav-item'}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>Store</span>
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => isActive ? 'bottom-nav-item active' : 'bottom-nav-item'}>
          <div className="cart-icon-wrapper">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && <span className="bottom-cart-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </NavLink>
        <NavLink to="/gamification" className={({ isActive }) => isActive ? 'bottom-nav-item active' : 'bottom-nav-item'}>
          <Gift size={22} />
          <span>Rewards</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => isActive ? 'bottom-nav-item active' : 'bottom-nav-item'}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>Profile</span>
        </NavLink>
      </nav>
    </>
  );
};

export default Header;