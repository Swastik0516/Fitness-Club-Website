import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/Home.css';

export default function HomePage() {
    useEffect(() => {
        document.title = 'FitClub | Premier Fitness & Strength Training';
    }, []);

    return (
        <Layout>
            {/* A. HERO SECTION */}
            <section className="hero">
                <div className="container hero-content">
                    <span className="hero-badge">Welcome to FitnessClub Fitness</span>
                    <h1 className="hero-title">
                        BUILD YOUR <br /><span>STRONGER SELF</span>
                    </h1>
                    <p className="hero-description">
                        Transform your body and mind with elite equipment, science-backed personal training,
                        and a supportive fitness community dedicated to your personal growth.
                    </p>
                    <div className="hero-actions">
                        <Link to="/membership" className="btn">Join Now</Link>
                        <Link to="/services" className="btn btn-secondary">Explore Programs</Link>
                    </div>
                </div>
            </section>

            {/* B. FITNESS STATISTICS SECTION */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">&#9733;</div>
                            <h3 className="stat-title">Expert Programs</h3>
                            <p className="stat-desc">Customized training routines built around your specific fitness level and personal targets.</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">&#9670;</div>
                            <h3 className="stat-title">Multiple Categories</h3>
                            <p className="stat-desc">Full access to free weights, Olympic lifting platforms, cardio decks, and functional zones.</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">&#10004;</div>
                            <h3 className="stat-title">Flexible Plans</h3>
                            <p className="stat-desc">Transparent monthly and seasonal memberships with no hidden maintenance fees.</p>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">&#9874;</div>
                            <h3 className="stat-title">Certified Guidance</h3>
                            <p className="stat-desc">Experienced trainers ready to guide your lifting form, diet strategies, and motivation.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* C. FEATURED SERVICES SECTION */}
            <section className="featured-services">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">What We Offer</span>
                        <h2 className="section-title">Featured <span>Training Programs</span></h2>
                        <p className="section-subtitle">
                            Whether you are beginning your fitness journey or training for advanced strength, our programs deliver results.
                        </p>
                    </div>

                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-card-img">
                                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80" alt="Strength Training" />
                            </div>
                            <div className="service-card-body">
                                <h3 className="service-card-title">Strength Training</h3>
                                <p className="service-card-desc">Build progressive muscle, bone density, and power utilizing barbells, dumbbells, and cable systems.</p>
                                <Link to="/services" className="service-card-link">Learn More &rarr;</Link>
                            </div>
                        </div>

                        <div className="service-card">
                            <div className="service-card-img">
                                <img src="https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=600&q=80" alt="Personal Training" />
                            </div>
                            <div className="service-card-body">
                                <h3 className="service-card-title">Personal Training</h3>
                                <p className="service-card-desc">Work one-on-one with a dedicated coach who creates workouts and nutrition guidance tailored to you.</p>
                                <Link to="/services" className="service-card-link">Learn More &rarr;</Link>
                            </div>
                        </div>

                        <div className="service-card">
                            <div className="service-card-img">
                                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80" alt="Cardio Training" />
                            </div>
                            <div className="service-card-body">
                                <h3 className="service-card-title">Cardio Training</h3>
                                <p className="service-card-desc">Boost your cardiovascular endurance, stamina, and heart health on high-performance commercial equipment.</p>
                                <Link to="/services" className="service-card-link">Learn More &rarr;</Link>
                            </div>
                        </div>

                        <div className="service-card">
                            <div className="service-card-img">
                                <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80" alt="Weight Management" />
                            </div>
                            <div className="service-card-body">
                                <h3 className="service-card-title">Weight Management</h3>
                                <p className="service-card-desc">Sustainable weight loss and body composition strategies combining metabolic conditioning with balanced nutrition.</p>
                                <Link to="/services" className="service-card-link">Learn More &rarr;</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* D. FEATURED PRODUCTS SECTION */}
            <section className="featured-products">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Supplement Shop</span>
                        <h2 className="section-title">Fuel Your <span>Performance</span></h2>
                        <p className="section-subtitle">
                            Explore sample supplements and gym accessories curated to assist your recovery, muscle synthesis, and gym energy.
                        </p>
                    </div>

                    <div className="products-grid">
                        <div className="product-card">
                            <div className="product-img-wrap">
                                <span className="product-tag">Protein</span>
                                <img src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=500&q=80" alt="100% Whey Gold Protein" />
                            </div>
                            <div className="product-body">
                                <span className="product-category">Whey Protein • 1 kg</span>
                                <h3 className="product-title">100% Whey Gold Protein</h3>
                                <p className="product-price">₹2,499</p>
                                <div className="product-actions">
                                    <Link to="/shop" className="btn btn-sm btn-block">View in Shop</Link>
                                </div>
                            </div>
                        </div>

                        <div className="product-card">
                            <div className="product-img-wrap">
                                <span className="product-tag">Strength</span>
                                <img src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=500&q=80" alt="Micronized Creatine Powder" />
                            </div>
                            <div className="product-body">
                                <span className="product-category">Creatine • 250g</span>
                                <h3 className="product-title">Micronized Creatine</h3>
                                <p className="product-price">₹899</p>
                                <div className="product-actions">
                                    <Link to="/shop" className="btn btn-sm btn-block">View in Shop</Link>
                                </div>
                            </div>
                        </div>

                        <div className="product-card">
                            <div className="product-img-wrap">
                                <span className="product-tag">Energy</span>
                                <img src="https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=500&q=80" alt="Ignite Pre-Workout Boost" />
                            </div>
                            <div className="product-body">
                                <span className="product-category">Pre-Workout • 300g</span>
                                <h3 className="product-title">Ignite Pre-Workout</h3>
                                <p className="product-price">₹1,299</p>
                                <div className="product-actions">
                                    <Link to="/shop" className="btn btn-sm btn-block">View in Shop</Link>
                                </div>
                            </div>
                        </div>

                        <div className="product-card">
                            <div className="product-img-wrap">
                                <span className="product-tag">Gear</span>
                                <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=500&q=80" alt="Stainless Steel Gym Shaker" />
                            </div>
                            <div className="product-body">
                                <span className="product-category">Accessories • 750ml</span>
                                <h3 className="product-title">Steel Pro Shaker Bottle</h3>
                                <p className="product-price">₹499</p>
                                <div className="product-actions">
                                    <Link to="/shop" className="btn btn-sm btn-block">View in Shop</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <Link to="/shop" className="btn btn-outline">Explore All Products &rarr;</Link>
                    </div>
                </div>
            </section>

            {/* E. BMI CALCULATOR PREVIEW SECTION */}
            <section className="bmi-preview">
                <div className="container">
                    <div className="bmi-banner">
                        <div className="bmi-banner-text">
                            <span className="section-tag">Interactive Fitness Tool</span>
                            <h2>Calculate Your <span>Body Mass Index</span></h2>
                            <p>
                                Curious about where you stand? Our interactive BMI Calculator accurately calculates your
                                category using both metric and imperial measurements, offering immediate insights into your fitness starting point.
                            </p>
                            <Link to="/bmi" className="btn">Calculate Your BMI &rarr;</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* F. CALL TO ACTION SECTION */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-box">
                        <span className="section-tag">Start Your Transformation</span>
                        <h2>Ready to Join <span>FitClub?</span></h2>
                        <p>
                            No matter where you are starting from, our supportive community, certified coaches,
                            and top-grade equipment are here to guide you every rep of the way.
                        </p>
                        <Link to="/membership" className="btn">View Membership Plans</Link>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
