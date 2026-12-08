import React, { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/Shop.css';

const categories = [
    { key: 'all', label: 'All Products' },
    { key: 'protein', label: 'Protein' },
    { key: 'creatine', label: 'Creatine' },
    { key: 'preworkout', label: 'Pre-Workout' },
    { key: 'accessories', label: 'Accessories & Snacks' }
];

function formatRupees(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

export default function ShopPage() {
    const { addItem } = useCart();
    const [currentCategory, setCurrentCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortMode, setSortMode] = useState('default');

    useEffect(() => {
        document.title = 'FitnessClub | Supplement Shop & Accessories';
    }, []);

    const filteredProducts = useMemo(() => {
        let list = products.filter((prod) =>
            currentCategory === 'all' ? true : prod.group === currentCategory
        );

        const q = searchQuery.trim().toLowerCase();
        if (q !== '') {
            list = list.filter(
                (prod) =>
                    prod.name.toLowerCase().includes(q) ||
                    prod.category.toLowerCase().includes(q) ||
                    prod.desc.toLowerCase().includes(q)
            );
        }

        if (sortMode === 'price-low') {
            list = [...list].sort((a, b) => a.price - b.price);
        } else if (sortMode === 'price-high') {
            list = [...list].sort((a, b) => b.price - a.price);
        } else if (sortMode === 'name-asc') {
            list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        }

        return list;
    }, [currentCategory, searchQuery, sortMode]);

    return (
        <Layout>
            <section
                className="page-banner"
                style={{
                    background:
                        "linear-gradient(rgba(10, 10, 13, 0.8), rgba(10, 10, 13, 0.92)), url('https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
                    padding: '75px 0',
                    textAlign: 'center',
                    borderBottom: '1px solid var(--border-subtle)'
                }}
            >
                <div className="container">
                    <span className="section-tag">Performance Nutrition</span>
                    <h1 style={{ fontSize: '44px', textTransform: 'uppercase', marginBottom: '12px' }}>
                        Supplement <span>Shop</span>
                    </h1>
                    <p style={{ fontSize: '17px', maxWidth: '650px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Explore premium workout proteins, creatine powders, pre-workouts, and workout accessories designed for your athletic goals.
                    </p>
                </div>
            </section>

            <section className="shop-page-section">
                <div className="container">
                    <div className="shop-controls">
                        <div className="shop-controls-top">
                            <div className="search-box-wrap">
                                <span className="search-icon">&#128269;</span>
                                <input
                                    type="text"
                                    id="shopSearchInput"
                                    className="search-input"
                                    placeholder="Search supplements, powders, shakers..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            <div className="sort-wrap">
                                <label htmlFor="shopSortSelect">Sort By:</label>
                                <select
                                    id="shopSortSelect"
                                    className="sort-select"
                                    value={sortMode}
                                    onChange={(e) => setSortMode(e.target.value)}
                                >
                                    <option value="default">Featured / Default</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name-asc">Product Name: A to Z</option>
                                </select>
                            </div>
                        </div>

                        <div className="filter-pills">
                            {categories.map((cat) => (
                                <button
                                    key={cat.key}
                                    type="button"
                                    className={`filter-btn${currentCategory === cat.key ? ' active' : ''}`}
                                    onClick={() => setCurrentCategory(cat.key)}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="shop-grid" id="shopGrid">
                        {filteredProducts.length === 0 ? (
                            <div className="empty-shop-msg">
                                <h3>No products found</h3>
                                <p>We couldn't find any supplement matching "{searchQuery}".</p>
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-sm"
                                    id="clearFilterBtn"
                                    onClick={() => {
                                        setSearchQuery('');
                                        setCurrentCategory('all');
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            filteredProducts.map((p) => (
                                <div className="shop-card" key={p.id}>
                                    <div className="shop-card-img-wrap">
                                        {p.badge && <span className="shop-card-badge">{p.badge}</span>}
                                        <img src={p.image} alt={p.name} />
                                    </div>
                                    <div className="shop-card-body">
                                        <span className="shop-card-category">{p.category}</span>
                                        <h3 className="shop-card-title">{p.name}</h3>
                                        <span className="shop-card-size">{p.size}</span>
                                        <p className="shop-card-desc">{p.desc}</p>
                                        <div className="shop-card-footer">
                                            <span className="shop-card-price">{formatRupees(p.price)}</span>
                                            <button
                                                type="button"
                                                className="btn btn-sm add-to-cart-btn"
                                                onClick={() => addItem(p)}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="shop-notice">
                        <div className="shop-notice-icon">&#9432;</div>
                        <p>
                            <strong>Demonstration Notice:</strong> Products, supplements, and accessories displayed in this store
                            represent sample fitness inventory for FitnessClub members. Prices are displayed in Indian Rupees (₹) for demonstration
                            purposes. No actual payment is processed or credit card required.
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
