import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/Contact.css';

export default function ContactPage() {
    const [searchParams] = useSearchParams();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('General Inquiry');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({ name: '', email: '', message: '' });
    const [submittedInfo, setSubmittedInfo] = useState(null);

    const successBoxRef = useRef(null);

    useEffect(() => {
        document.title = 'FitnessClub | Contact Us & Inquiries';
    }, []);

    useEffect(() => {
        const planParam = searchParams.get('plan');
        const serviceParam = searchParams.get('service');

        if (planParam) {
            setSubject('Membership Enrollment');
            setMessage(
                `Hello FitnessClub team, I would like to enroll in the ${planParam} membership plan. Please guide me through the registration steps.`
            );
        } else if (serviceParam) {
            setSubject('Personal Training Inquiry');
            setMessage(
                `Hello FitnessClub team, I am interested in booking a session for ${serviceParam}. Please let me know available training slots.`
            );
        }
    }, [searchParams]);

    function handleSubmit(e) {
        e.preventDefault();

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanMessage = message.trim();
        const nextErrors = { name: '', email: '', message: '' };

        if (!cleanName) {
            nextErrors.name = 'Please enter your full name.';
        } else if (cleanName.length < 2) {
            nextErrors.name = 'Name must be at least 2 characters long.';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!cleanEmail) {
            nextErrors.email = 'Please enter your email address.';
        } else if (!emailRegex.test(cleanEmail)) {
            nextErrors.email = 'Please enter a valid email format (e.g. name@example.com).';
        }

        if (!cleanMessage) {
            nextErrors.message = 'Please enter your message.';
        } else if (cleanMessage.length < 10) {
            nextErrors.message = 'Message must be at least 10 characters long.';
        }

        setErrors(nextErrors);
        if (nextErrors.name || nextErrors.email || nextErrors.message) {
            return;
        }

        setSubmittedInfo({
            name: cleanName,
            email: cleanEmail,
            subject
        });

        setName('');
        setEmail('');
        setSubject('General Inquiry');
        setMessage('');

        setTimeout(() => {
            if (successBoxRef.current) {
                successBoxRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 0);
    }

    return (
        <Layout>
            <section
                className="page-banner"
                style={{
                    background:
                        "linear-gradient(rgba(10, 10, 13, 0.8), rgba(10, 10, 13, 0.92)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
                    padding: '75px 0',
                    textAlign: 'center',
                    borderBottom: '1px solid var(--border-subtle)'
                }}
            >
                <div className="container">
                    <span className="section-tag">Direct Communication</span>
                    <h1 style={{ fontSize: '44px', textTransform: 'uppercase', marginBottom: '12px' }}>
                        Contact <span>FitnessClub</span>
                    </h1>
                    <p style={{ fontSize: '17px', maxWidth: '650px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Have questions about membership plans, training programs, or supplement orders? Reach out to our team.
                    </p>
                </div>
            </section>

            <section className="contact-page-section">
                <div className="container">
                    <div className="contact-layout">
                        <div className="contact-info-card">
                            <span className="section-tag">Reach Our Team</span>
                            <h2>Get In <span>Touch</span></h2>
                            <p>
                                We are here to answer your fitness questions, schedule your facility tour,
                                or help you select the ideal membership tier.
                            </p>

                            <div className="contact-detail-items">
                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">&#128205;</div>
                                    <div className="contact-detail-text">
                                        <h4>Club Location</h4>
                                        <p>Fitness Avenue, India</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">&#128222;</div>
                                    <div className="contact-detail-text">
                                        <h4>Direct Telephone</h4>
                                        <p>+91 98765 43210</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">&#9993;</div>
                                    <div className="contact-detail-text">
                                        <h4>Official Email</h4>
                                        <p>FitnessClub@gmail.com</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <div className="contact-detail-icon">&#9200;</div>
                                    <div className="contact-detail-text">
                                        <h4>Operating Hours</h4>
                                        <p>
                                            Mon–Fri: 6:00 AM – 10:00 PM<br />
                                            Sat: 7:00 AM – 9:00 PM<br />
                                            Sun: 8:00 AM – 6:00 PM
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-card">
                            <h2>Send Us a <span>Message</span></h2>
                            <p>Fill out the form below and we will get back to your inquiry promptly.</p>

                            <div
                                id="contactSuccessBox"
                                ref={successBoxRef}
                                className={`contact-success-box${submittedInfo ? ' show' : ''}`}
                                role="status"
                                aria-live="polite"
                            >
                                {submittedInfo && (
                                    <>
                                        <h3>&#10003; Message Received Successfully!</h3>
                                        <p>
                                            Thank you, <strong>{submittedInfo.name}</strong>. Your inquiry regarding{' '}
                                            <strong>{submittedInfo.subject}</strong> has been logged.
                                        </p>
                                        <p>
                                            Our team will get back to you at <strong>{submittedInfo.email}</strong> shortly.
                                        </p>
                                        <p className="demo-form-notice">
                                            Note: This is a front-end demonstration without a backend server; no external email was dispatched.
                                        </p>
                                    </>
                                )}
                            </div>

                            <form id="contactForm" onSubmit={handleSubmit} noValidate>
                                <div className={`form-group${errors.name ? ' has-error' : ''}`} id="nameGroup">
                                    <label htmlFor="contactName">Full Name *</label>
                                    <input
                                        type="text"
                                        id="contactName"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            setErrors((prev) => ({ ...prev, name: '' }));
                                        }}
                                        required
                                    />
                                    <span className="field-error-msg" id="nameError">{errors.name}</span>
                                </div>

                                <div className={`form-group${errors.email ? ' has-error' : ''}`} id="emailGroup">
                                    <label htmlFor="contactEmail">Email Address *</label>
                                    <input
                                        type="email"
                                        id="contactEmail"
                                        placeholder="e.g. name@example.com"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setErrors((prev) => ({ ...prev, email: '' }));
                                        }}
                                        required
                                    />
                                    <span className="field-error-msg" id="emailError">{errors.email}</span>
                                </div>

                                <div className="form-group" id="subjectGroup">
                                    <label htmlFor="contactSubject">Subject *</label>
                                    <select
                                        id="contactSubject"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                    >
                                        <option value="General Inquiry">General Club Inquiry</option>
                                        <option value="Membership Enrollment">Membership Enrollment</option>
                                        <option value="Personal Training Inquiry">Personal Training Session</option>
                                        <option value="Supplement Shop Question">Supplement Shop Question</option>
                                        <option value="Facility Tour Request">Facility Tour Request</option>
                                    </select>
                                    <span className="field-error-msg" id="subjectError"></span>
                                </div>

                                <div className={`form-group${errors.message ? ' has-error' : ''}`} id="messageGroup">
                                    <label htmlFor="contactMessage">Your Message *</label>
                                    <textarea
                                        id="contactMessage"
                                        rows="5"
                                        placeholder="Tell us how we can help with your fitness journey..."
                                        value={message}
                                        onChange={(e) => {
                                            setMessage(e.target.value);
                                            setErrors((prev) => ({ ...prev, message: '' }));
                                        }}
                                        required
                                    ></textarea>
                                    <span className="field-error-msg" id="messageError">{errors.message}</span>
                                </div>

                                <button type="submit" className="btn btn-block" id="contactSubmitBtn">
                                    Send Message &rarr;
                                </button>
                            </form>

                            <p className="demo-form-notice" style={{ marginTop: '20px' }}>
                                ℹ Frontend Demonstration: Client-side validation checks all fields. Because this website has no server backend, no actual email will be transmitted.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
