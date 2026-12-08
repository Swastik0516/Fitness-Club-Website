import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/Membership.css';

export default function MembershipPage() {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [modalPlan, setModalPlan] = useState(null);

    useEffect(() => {
        document.title = 'FitnessClub | Membership Plans & Pricing';
    }, []);

    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === 'Escape' && modalPlan) {
                setModalPlan(null);
            }
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [modalPlan]);

    function handleSelectPlan(name, price) {
        setSelectedPlan(name);
        setModalPlan({ name, price });
    }

    return (
        <Layout>
            <section
                className="page-banner"
                style={{
                    background:
                        "linear-gradient(rgba(10, 10, 13, 0.8), rgba(10, 10, 13, 0.92)), url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
                    padding: '75px 0',
                    textAlign: 'center',
                    borderBottom: '1px solid var(--border-subtle)'
                }}
            >
                <div className="container">
                    <span className="section-tag">Flexible Options</span>
                    <h1 style={{ fontSize: '44px', textTransform: 'uppercase', marginBottom: '12px' }}>
                        Membership <span>Plans</span>
                    </h1>
                    <p style={{ fontSize: '17px', maxWidth: '650px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Simple, transparent pricing with no hidden registration fees. Pick the plan that matches your training schedule.
                    </p>
                </div>
            </section>

            <section className="pricing-page-section">
                <div className="container">
                    <div className="pricing-grid">
                        {/* Basic Plan */}
                        <div className={`pricing-card${selectedPlan === 'Basic' ? ' selected' : ''}`} id="cardBasic">
                            <h3>Basic</h3>
                            <p className="price">
                                ₹2,500<span>/month</span>
                            </p>
                            <ul>
                                <li>Full Gym Floor Access</li>
                                <li>Free Weights & Resistance Equipment</li>
                                <li>Day-Use Locker Room & Showers</li>
                            </ul>
                            <button
                                type="button"
                                className="btn btn-secondary select-plan-btn"
                                onClick={() => handleSelectPlan('Basic', '₹2,500/month')}
                            >
                                Select Plan
                            </button>
                        </div>

                        {/* Premium Plan */}
                        <div className={`pricing-card premium${selectedPlan === 'Premium' ? ' selected' : ''}`} id="cardPremium">
                            <span className="popular-badge">Most Popular</span>
                            <h3>Premium</h3>
                            <p className="price">
                                ₹3,500<span>/month</span>
                            </p>
                            <ul>
                                <li>All Basic Membership Features</li>
                                <li>Unlimited Group Fitness Classes</li>
                                <li>Personal Trainer App Access</li>
                                <li>Complimentary Fitness Assessment</li>
                            </ul>
                            <button
                                type="button"
                                className="btn select-plan-btn"
                                onClick={() => handleSelectPlan('Premium', '₹3,500/month')}
                            >
                                Select Plan
                            </button>
                        </div>

                        {/* 6 Months Plan */}
                        <div className={`pricing-card${selectedPlan === '6 Months' ? ' selected' : ''}`} id="card6Months">
                            <h3>6 Months</h3>
                            <p className="price">
                                ₹15,000<span>/6 months</span>
                            </p>
                            <ul>
                                <li>Full Gym & Functional Area Access</li>
                                <li>All Resistance & Olympic Equipment</li>
                                <li>Day-Use Locker Room & Showers</li>
                                <li>All Group Fitness & Yoga Classes</li>
                                <li>1 Free Diet Consultation Session</li>
                            </ul>
                            <button
                                type="button"
                                className="btn btn-secondary select-plan-btn"
                                onClick={() => handleSelectPlan('6 Months', '₹15,000/6 months')}
                            >
                                Select Plan
                            </button>
                        </div>
                    </div>

                    <div className="membership-faq">
                        <div className="section-header">
                            <span className="section-tag">Common Questions</span>
                            <h2 className="section-title">Membership <span>FAQ</span></h2>
                        </div>

                        <div className="faq-grid">
                            <div className="faq-card">
                                <h4>Is there any initial joining or sign-up fee?</h4>
                                <p>No, FitnessClub does not charge hidden sign-up or admin charges. What you see on the plan is what you pay.</p>
                            </div>

                            <div className="faq-card">
                                <h4>Can I freeze my membership if I travel?</h4>
                                <p>Yes, members on 6-month plans can freeze their account for up to 30 days with prior notice at our front desk.</p>
                            </div>

                            <div className="faq-card">
                                <h4>Are locker rooms and showers included?</h4>
                                <p>Yes, all active FitnessClub memberships include access to clean, modern day-use lockers and hot showers.</p>
                            </div>

                            <div className="faq-card">
                                <h4>How do I finalize my registration?</h4>
                                <p>Simply select your plan above, then complete your registration details at our front desk or via our Contact page.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div
                id="membershipModal"
                className={`modal-overlay${modalPlan ? ' active' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-hidden={modalPlan ? 'false' : 'true'}
                aria-labelledby="modalPlanTitle"
                onClick={(e) => {
                    if (e.target === e.currentTarget) setModalPlan(null);
                }}
            >
                <div className="modal-box">
                    <button
                        type="button"
                        className="modal-close-btn"
                        id="modalCloseBtn"
                        aria-label="Close dialog"
                        onClick={() => setModalPlan(null)}
                    >
                        &times;
                    </button>
                    <div className="modal-icon">&#10003;</div>

                    <h3>Plan Selected!</h3>
                    <p className="modal-plan-name" id="modalPlanTitle">
                        {modalPlan ? `${modalPlan.name} Plan` : 'Basic Plan'}
                    </p>
                    <p className="modal-plan-price" id="modalPlanPrice">
                        {modalPlan ? modalPlan.price : '₹2,500 / month'}
                    </p>

                    <p className="modal-desc">
                        Great choice! We have marked this plan as your selection.
                        No immediate online payment is required. You can proceed to Contact Us to ask any questions or complete your registration.
                    </p>

                    <div className="modal-actions">
                        <Link
                            to={modalPlan ? `/contact?plan=${encodeURIComponent(modalPlan.name)}` : '/contact'}
                            className="btn"
                            id="modalProceedBtn"
                            onClick={() => setModalPlan(null)}
                        >
                            Proceed to Registration &rarr;
                        </Link>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            id="modalCancelBtn"
                            onClick={() => setModalPlan(null)}
                        >
                            Choose Another Plan
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
