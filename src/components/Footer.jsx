import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col footer-brand">
                        <Link to="/home" className="logo">
                            Fit<span>Club</span><span className="logo-dot"></span>
                        </Link>
                        <p>
                            Transform your body and mind with premium fitness facilities,
                            expert strength coaching, and dedicated community support.
                        </p>
                        <div className="footer-socials">
                            <a href="#instagram" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="Instagram">IG</a>
                            <a href="#facebook" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="Facebook">FB</a>
                            <a href="#youtube" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="YouTube">YT</a>
                            <a href="#twitter" onClick={(e) => e.preventDefault()} className="social-icon" aria-label="Twitter">X</a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/home">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/bmi">BMI Calculator</Link></li>
                            <li><Link to="/shop">Supplement Shop</Link></li>
                            <li><Link to="/membership">Membership</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Club Hours</h4>
                        <ul className="footer-info-list">
                            <li>
                                <strong>Monday – Friday:</strong>
                                <span>6:00 AM – 10:00 PM</span>
                            </li>
                            <li>
                                <strong>Saturday:</strong>
                                <span>7:00 AM – 9:00 PM</span>
                            </li>
                            <li>
                                <strong>Sunday:</strong>
                                <span>8:00 AM – 6:00 PM</span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact Info</h4>
                        <ul className="footer-info-list">
                            <li>
                                <strong>Location:</strong>
                                <span>Fitness Avenue, India</span>
                            </li>
                            <li>
                                <strong>Telephone:</strong>
                                <span>+91 98765 43210</span>
                            </li>
                            <li>
                                <strong>Email:</strong>
                                <span>fitclub@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 FitClub. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="/membership">Terms</Link>
                        <Link to="/contact">Privacy</Link>
                        <Link to="/about">Support</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
