import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

function formatRupees(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
}

export default function CartPage() {
    const { items, subtotal, incrementItem, decrementItem, removeItem, clearCart } = useCart();

    const [modalOpen, setModalOpen] = useState(false);
    const [receipt, setReceipt] = useState(null);
    const [custName, setCustName] = useState('');
    const [custEmail, setCustEmail] = useState('');
    const [custAddress, setCustAddress] = useState('');
    const [checkoutError, setCheckoutError] = useState('');

    useEffect(() => {
        document.title = 'FitnessClub | Shopping Cart & Checkout';
    }, []);

    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === 'Escape' && modalOpen) {
                setModalOpen(false);
            }
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [modalOpen]);

    function handleClearCart() {
        if (window.confirm('Are you sure you want to clear all items from your cart?')) {
            clearCart(false);
        }
    }

    function openCheckoutModal() {
        if (items.length === 0) {
            window.alert('Your cart is empty. Add products before checking out.');
            return;
        }
        setReceipt(null);
        setCustName('');
        setCustEmail('');
        setCustAddress('');
        setCheckoutError('');
        setModalOpen(true);
    }

    function handleCheckoutSubmit(e) {
        e.preventDefault();
        const name = custName.trim();
        const email = custEmail.trim();
        const address = custAddress.trim();

        if (!name || name.length < 2) {
            setCheckoutError('Please enter your full name.');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            setCheckoutError('Please enter a valid email address.');
            return;
        }
        if (!address || address.length < 5) {
            setCheckoutError('Please enter your shipping/delivery address.');
            return;
        }

        const orderId = 'FC-' + Math.floor(100000 + Math.random() * 900000);
        const orderItems = items.map((item) => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity || 1,
            lineTotal: item.price * (item.quantity || 1)
        }));

        setReceipt({
            orderId,
            name,
            email,
            address,
            items: orderItems,
            total: subtotal
        });
        clearCart(true);
    }

    return (
        <Layout>
            <section
                className="page-banner"
                style={{
                    background:
                        "linear-gradient(rgba(10, 10, 13, 0.8), rgba(10, 10, 13, 0.92)), url('https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
                    padding: '70px 0',
                    textAlign: 'center',
                    borderBottom: '1px solid var(--border-subtle)'
                }}
            >
                <div className="container">
                    <span className="section-tag">Order Overview</span>
                    <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '12px' }}>
                        Shopping <span>Cart</span>
                    </h1>
                    <p style={{ fontSize: '17px', maxWidth: '650px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Manage your selected fitness supplements and accessories before proceeding to demonstration checkout.
                    </p>
                </div>
            </section>

            <section className="cart-page-section">
                <div className="container">
                    {items.length === 0 ? (
                        <div className="empty-cart-card" id="emptyCartContainer">
                            <div className="empty-cart-icon">&#128722;</div>
                            <h3>Your Shopping Cart is Empty</h3>
                            <p>
                                Looks like you haven't added any supplements or gear yet. Check out our store to power up your workout routine!
                            </p>
                            <Link to="/shop" className="btn">Browse Supplement Shop &rarr;</Link>
                        </div>
                    ) : (
                        <div className="cart-layout" id="cartLayoutContainer">
                            <div className="cart-items-card">
                                <div className="cart-header-row">
                                    <h2>Cart Items</h2>
                                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Standard Demo Store</span>
                                </div>

                                <div id="cartItemsList">
                                    {items.map((item) => {
                                        const itemTotal = (item.price || 0) * (item.quantity || 1);
                                        return (
                                            <div className="cart-item" key={item.id}>
                                                <div className="cart-item-img">
                                                    <img src={item.image} alt={item.name} />
                                                </div>

                                                <div className="cart-item-info">
                                                    <h4>{item.name}</h4>
                                                    <span>{item.size || item.category || ''}</span>
                                                </div>

                                                <div className="cart-item-price">
                                                    {formatRupees(item.price)}
                                                </div>

                                                <div className="qty-control">
                                                    <button
                                                        type="button"
                                                        className="qty-btn qty-minus"
                                                        aria-label="Decrease quantity"
                                                        onClick={() => decrementItem(item.id)}
                                                    >
                                                        −
                                                    </button>
                                                    <span className="qty-number">{item.quantity || 1}</span>
                                                    <button
                                                        type="button"
                                                        className="qty-btn qty-plus"
                                                        aria-label="Increase quantity"
                                                        onClick={() => incrementItem(item.id)}
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <div className="cart-item-subtotal">
                                                    {formatRupees(itemTotal)}
                                                </div>

                                                <button
                                                    type="button"
                                                    className="cart-item-remove"
                                                    title="Remove item"
                                                    aria-label="Remove item"
                                                    onClick={() => removeItem(item.id)}
                                                >
                                                    &#10005;
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="cart-table-footer">
                                    <Link to="/shop" className="btn btn-secondary btn-sm">&larr; Continue Shopping</Link>
                                    <button type="button" className="btn btn-outline btn-sm" id="clearCartBtn" onClick={handleClearCart}>
                                        Clear Cart
                                    </button>
                                </div>
                            </div>

                            <div className="order-summary-card">
                                <h3>Order Summary</h3>

                                <div className="summary-row">
                                    <span>Items Subtotal:</span>
                                    <span id="cartSubtotal">{formatRupees(subtotal)}</span>
                                </div>

                                <div className="summary-row">
                                    <span>Shipping:</span>
                                    <span className="free-shipping-tag">FREE (Club Member)</span>
                                </div>

                                <div className="summary-row">
                                    <span>Estimated Tax:</span>
                                    <span>Included</span>
                                </div>

                                <div className="summary-row total-row">
                                    <span>Total:</span>
                                    <span id="cartTotal">{formatRupees(subtotal)}</span>
                                </div>

                                <div style={{ marginTop: '25px' }}>
                                    <button type="button" className="btn btn-block" id="checkoutBtn" onClick={openCheckoutModal}>
                                        Proceed to Checkout &rarr;
                                    </button>
                                </div>

                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '15px' }}>
                                    ℹ Front-end demo checkout. No actual monetary transactions take place.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* DEMO CHECKOUT MODAL */}
            <div
                className={`checkout-modal-overlay${modalOpen ? ' active' : ''}`}
                id="checkoutModal"
                role="dialog"
                aria-modal="true"
                aria-hidden={modalOpen ? 'false' : 'true'}
                aria-labelledby="modalCheckoutTitle"
                onClick={(e) => {
                    if (e.target === e.currentTarget) setModalOpen(false);
                }}
            >
                <div className="checkout-modal-box">
                    <button
                        type="button"
                        className="modal-close-x"
                        id="closeCheckoutBtn"
                        aria-label="Close checkout"
                        onClick={() => setModalOpen(false)}
                    >
                        &times;
                    </button>

                    {!receipt ? (
                        <div id="checkoutFormView">
                            <h3 id="modalCheckoutTitle" style={{ fontSize: '24px', textTransform: 'uppercase', marginBottom: '8px' }}>
                                Demo <span>Checkout</span>
                            </h3>
                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                                Order Total: <strong id="modalOrderTotal" style={{ color: 'var(--accent-red)', fontSize: '18px' }}>{formatRupees(subtotal)}</strong>
                            </p>

                            <div
                                style={{
                                    backgroundColor: 'rgba(255, 42, 59, 0.1)',
                                    border: '1px solid var(--accent-red)',
                                    padding: '14px 16px',
                                    borderRadius: '6px',
                                    marginBottom: '22px',
                                    fontSize: '13px',
                                    color: '#ffb3b8',
                                    lineHeight: 1.5
                                }}
                            >
                                <strong>&#9432; Demonstration Only:</strong> This website does not process real payments.
                                We do not collect credit card details, CVVs, UPI PINs, or bank passwords.
                            </div>

                            <form id="checkoutForm" onSubmit={handleCheckoutSubmit} noValidate>
                                <div style={{ marginBottom: '16px' }}>
                                    <label htmlFor="custName" style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="custName"
                                        placeholder="Enter your full name"
                                        value={custName}
                                        onChange={(e) => setCustName(e.target.value)}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 14px',
                                            background: 'var(--bg-secondary)',
                                            border: '1px solid var(--border-subtle)',
                                            borderRadius: 'var(--radius-sm)',
                                            color: '#fff',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label htmlFor="custEmail" style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="custEmail"
                                        placeholder="e.g. name@example.com"
                                        value={custEmail}
                                        onChange={(e) => setCustEmail(e.target.value)}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 14px',
                                            background: 'var(--bg-secondary)',
                                            border: '1px solid var(--border-subtle)',
                                            borderRadius: 'var(--radius-sm)',
                                            color: '#fff',
                                            fontSize: '15px'
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label htmlFor="custAddress" style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '6px' }}>
                                        Delivery Address *
                                    </label>
                                    <textarea
                                        id="custAddress"
                                        rows="3"
                                        placeholder="Enter your street, city, state, postal code"
                                        value={custAddress}
                                        onChange={(e) => setCustAddress(e.target.value)}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '12px 14px',
                                            background: 'var(--bg-secondary)',
                                            border: '1px solid var(--border-subtle)',
                                            borderRadius: 'var(--radius-sm)',
                                            color: '#fff',
                                            fontSize: '15px',
                                            resize: 'vertical'
                                        }}
                                    ></textarea>
                                </div>

                                <div id="checkoutErrorMsg" style={{ color: '#ff4d5a', fontSize: '13px', fontWeight: 600, marginBottom: '14px' }}>
                                    {checkoutError}
                                </div>

                                <button type="submit" className="btn btn-block">Place Demo Order</button>
                            </form>
                        </div>
                    ) : (
                        <div id="checkoutSuccessView">
                            <div className="confirmation-receipt">
                                <div className="confirmation-check-icon">&#10003;</div>
                                <h3 style={{ fontSize: '26px', textTransform: 'uppercase', marginBottom: '8px' }}>Order Confirmed!</h3>
                                <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
                                    Thank you for your demo order. Your order summary is shown below:
                                </p>

                                <div className="receipt-details" id="receiptDetails">
                                    <p><strong>Order ID:</strong> {receipt.orderId}</p>
                                    <p><strong>Customer:</strong> {receipt.name}</p>
                                    <p><strong>Email:</strong> {receipt.email}</p>
                                    <p><strong>Delivery Address:</strong> {receipt.address}</p>
                                    <p style={{ marginTop: '12px', marginBottom: '6px' }}><strong>Items Ordered:</strong></p>
                                    <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                        {receipt.items.map((item) => (
                                            <li key={item.id}>
                                                {item.name} × {item.quantity} — {formatRupees(item.lineTotal)}
                                            </li>
                                        ))}
                                    </ul>
                                    <p style={{ fontSize: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
                                        <strong>Total Amount:</strong>{' '}
                                        <span style={{ color: 'var(--accent-red)', fontWeight: 800 }}>
                                            {formatRupees(receipt.total)}
                                        </span>
                                    </p>
                                </div>

                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: '25px' }}>
                                    Note: This is a front-end simulation for the FitnessClub website. No real order or payment was processed.
                                </p>

                                <Link to="/shop" className="btn btn-block" onClick={() => setModalOpen(false)}>
                                    Return to Supplement Shop
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
