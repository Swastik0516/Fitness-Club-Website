import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import AboutEquipment from '../components/AboutEquipment';
import '../styles/About.css';

export default function About() {
    useEffect(() => {
        document.title = 'FitnessClub | About Us & Gym Equipment';
    }, []);

    return (
        <Layout>
            {/* Page Banner */}
            <section className="page-banner">
                <div className="container">
                    <span className="section-tag">Who We Are</span>
                    <h1>About <span>FitClub</span></h1>
                    <p>
                        Committed to empowering individuals through disciplined strength training,
                        evidence-based coaching, and world-class athletic facilities.
                    </p>
                </div>
            </section>

            {/* About Story & Mission */}
            <section className="about-story">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text">
                            <span className="section-tag">Our Mission & Identity</span>
                            <h2>Dedicated to Your <span>Health & Strength</span></h2>
                            <p>
                                At FitClub, we believe fitness is not a seasonal resolution—it is a lifelong foundation for vitality,
                                confidence, and longevity. We was founded with a straightforward mission: to deliver an inspiring,
                                uncluttered fitness environment where newcomers and competitive lifters alike receive genuine support.
                            </p>
                            <p>
                                From our hand-picked commercial strength stations to our certified coaching staff, every detail
                                at FitClub is organized to give you an effective, safe, and motivating training experience.
                            </p>
                            <div style={{ marginTop: '30px' }}>
                                <Link to="/membership" className="btn">Explore Memberships</Link>
                            </div>
                        </div>

                        <div className="about-image">
                            <img
                                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80"
                                alt="Spacious, clean modern gym training floor"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Philosophy / Values */}
            <section className="philosophy-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Our Core Values</span>
                        <h2 className="section-title">The FitClub <span>Philosophy</span></h2>
                        <p className="section-subtitle">
                            Three foundational principles that shape our programming, equipment selection, and club culture.
                        </p>
                    </div>

                    <div className="values-grid">
                        <div className="value-card">
                            <span className="value-number">01</span>
                            <h3>Science-Backed Training</h3>
                            <p>We emphasize biomechanically sound form, structured progressive overload, and intelligent recovery protocols over fitness fads.</p>
                        </div>

                        <div className="value-card">
                            <span className="value-number">02</span>
                            <h3>Inclusive & Motivating</h3>
                            <p>Every person walking through our doors receives respectful, encouraging guidance regardless of their current athletic starting line.</p>
                        </div>

                        <div className="value-card">
                            <span className="value-number">03</span>
                            <h3>Clean, Safe Facilities</h3>
                            <p>Continuous sanitization, meticulous equipment servicing, and shock-absorbing flooring provide peace of mind during your hardest reps.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Training Facilities Overview */}
            <section className="facilities-overview">
                <div className="container">
                    <div className="section-header">
                        <span className="section-tag">Facility Standards</span>
                        <h2 className="section-title">Engineered for <span>Peak Performance</span></h2>
                        <p className="section-subtitle">
                            Every square foot of FitClub is built with high-grade materials to support serious training.
                        </p>
                    </div>

                    <div className="facilities-grid">
                        <div className="facility-feature">
                            <div className="facility-icon">&#127947;</div>
                            <div className="facility-info">
                                <h3>Olympic Weight Platforms</h3>
                                <p>Deadlift platforms with dense rubber tiles to preserve barbells and dampen vibration.</p>
                            </div>
                        </div>

                        <div className="facility-feature">
                            <div className="facility-icon">&#10052;</div>
                            <div className="facility-info">
                                <h3>Climate Controlled</h3>
                                <p>Optimal indoor air filtration and climate regulation to keep training spaces fresh and energizing.</p>
                            </div>
                        </div>

                        <div className="facility-feature">
                            <div className="facility-icon">&#128274;</div>
                            <div className="facility-info">
                                <h3>Locker & Shower Amenities</h3>
                                <p>Secure day-use lockers and hot showers so you can head straight to work or home refreshed.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8-ITEM GYM EQUIPMENT GALLERY */}
            <AboutEquipment />
        </Layout>
    );
}
