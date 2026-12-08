import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/Services.css';

const servicesList = [
    {
        number: '01',
        title: 'Strength Training',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
        alt: 'Strength Training with heavy barbells',
        desc: 'Build foundational muscular power, core stability, and lean tissue through structured progressive overload utilizing free weights, Olympic lifting bars, and heavy-duty cable stations.',
        query: 'Strength Training'
    },
    {
        number: '02',
        title: 'Cardio Training',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80',
        alt: 'Cardio Training on running track and equipment',
        desc: 'Enhance lung capacity, stamina, and cardiovascular health through heart-rate-guided treadmill workouts, rowing machines, stationary cycles, and high-intensity interval conditioning.',
        query: 'Cardio Training'
    },
    {
        number: '03',
        title: 'Personal Training',
        image: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=600&q=80',
        alt: 'Personal trainer coaching client with proper technique',
        desc: 'Receive dedicated one-on-one attention from certified fitness coaches who tailor training schedules, monitor lifting mechanics, and keep you accountable toward your targets.',
        query: 'Personal Training'
    },
    {
        number: '04',
        title: 'Weight Management',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80',
        alt: 'Healthy nutrition and body transformation',
        desc: 'Combine metabolic workouts with practical nutritional guidance to burn excess body fat or healthily gain muscle mass sustainably, without extreme restrictions.',
        query: 'Weight Management'
    },
    {
        number: '05',
        title: 'Group Fitness & Yoga',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
        alt: 'Group yoga and bodyweight fitness session',
        desc: 'Stay motivated in an energetic group environment. Enjoy coach-led HIIT bootcamps, flexibility yoga classes, and functional circuit drills alongside fellow club members.',
        query: 'Group Fitness'
    },
    {
        number: '06',
        title: 'Functional Training',
        image: 'https://images.unsplash.com/photo-1600679472829-3044539ce8ed?auto=format&fit=crop&w=600&q=80',
        alt: 'Functional cross-training and kettlebell conditioning',
        desc: 'Train your body for real-world athletic demands with kettlebells, plyometric boxes, medicine balls, sled pushes, and battle ropes to develop multi-planar power and joint resilience.',
        query: 'Functional Training'
    }
];

export default function ServicesPage() {
    useEffect(() => {
        document.title = 'FitnessClub | Professional Training Programs & Services';
    }, []);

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
                    <span className="section-tag">Targeted Fitness Programs</span>
                    <h1 style={{ fontSize: '44px', textTransform: 'uppercase', marginBottom: '12px' }}>
                        Our <span>Services</span>
                    </h1>
                    <p style={{ fontSize: '17px', maxWidth: '650px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Explore our specialized workout categories designed to elevate strength, endurance, mobility, and everyday energy.
                    </p>
                </div>
            </section>

            <section className="services-page-section">
                <div className="container">
                    <div className="services-full-grid">
                        {servicesList.map((service) => (
                            <div className="service-full-card" key={service.number}>
                                <div className="service-full-img">
                                    <span className="service-full-number">{service.number}</span>
                                    <img src={service.image} alt={service.alt} />
                                </div>
                                <div className="service-full-body">
                                    <h3>{service.title}</h3>
                                    <p>{service.desc}</p>
                                    <Link
                                        to={`/contact?service=${encodeURIComponent(service.query)}`}
                                        className="btn btn-sm"
                                    >
                                        Book a Session
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
