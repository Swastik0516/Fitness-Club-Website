import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { totalCount } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);
    const navLinksRef = useRef(null);
    const navToggleRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(e) {
            const inside =
                (navToggleRef.current && navToggleRef.current.contains(e.target)) ||
                (navLinksRef.current && navLinksRef.current.contains(e.target));
            if (!inside && menuOpen) {
                setMenuOpen(false);
            }
        }
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [menuOpen]);

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <header>
            <nav className="container navbar">
                <Link to="/home" className="logo">
                    Fitness<span>Club</span><span className="logo-dot"></span>
                </Link>

                <ul
                    className={`nav-links${menuOpen ? ' active' : ''}`}
                    id="navLinks"
                    ref={navLinksRef}
                >
                    <li><NavLink to="/home" onClick={closeMenu}>Home</NavLink></li>
                    <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
                    <li><NavLink to="/services" onClick={closeMenu}>Services</NavLink></li>
                    <li><NavLink to="/bmi" onClick={closeMenu}>BMI Calculator</NavLink></li>
                    <li><NavLink to="/shop" onClick={closeMenu}>Shop</NavLink></li>
                    <li><NavLink to="/membership" onClick={closeMenu}>Membership</NavLink></li>
                    <li><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink></li>
                </ul>

                <div className="nav-actions">
                    <Link to="/cart" className="cart-link" aria-label="Shopping Cart">
                        <span>🛒</span>
                        <span
                            className="cart-badge"
                            id="navCartCount"
                            style={{ display: totalCount > 0 ? 'flex' : 'none' }}
                        >
                            {totalCount}
                        </span>
                    </Link>

                    <button
                        type="button"
                        className={`nav-toggle${menuOpen ? ' open' : ''}`}
                        id="navToggle"
                        ref={navToggleRef}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen ? 'true' : 'false'}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </nav>
        </header>
    );
}
