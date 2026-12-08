import React from 'react';
import '../styles/AboutEquipment.css';

const equipmentItems = [
    {
        tag: 'Free Weights',
        title: 'Dumbbells & Plates',
        image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=700&q=80',
        alt: 'Ergonomic dumbbells and cast-iron weight plates on gym rack',
        desc: 'Hex and urethane dumbbells from 2.5 kg up to 50 kg alongside precision calibrated Olympic weight plates.'
    },
    {
        tag: 'Strength',
        title: 'Barbells & Bumper Plates',
        image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=700&q=80',
        alt: 'Olympic barbell loaded with bumper plates on lifting platform',
        desc: 'Hardened chrome Olympic bars, EZ curl bars, and high-density bumper plates for deadlifts and cleans.'
    },
    {
        tag: 'Cardio',
        title: 'Treadmills & Running Decks',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9kkHYiKIdPKxeEW8qsS5oOJMnBv9Imr-C-5agfcJN2Q&s=10',
        alt: 'Row of commercial electronic treadmills in cardio zone',
        desc: 'Commercial motorized treadmills featuring incline adjustments, shock cushioning, and heart-rate monitors.'
    },
    {
        tag: 'Endurance',
        title: 'Exercise Bikes & Spinners',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaDb9lfWBC_e2Iw9sJPOl9F96wx0ivd-v_GclVOCs-Uw&s=10',
        alt: 'Stationary exercise bikes and spin cycle equipment in gym',
        desc: 'Precision magnetic resistance stationary bikes and air assault bikes for low-impact cardio intervals.'
    },
    {
        tag: 'Power Cages',
        title: 'Squat Racks & Power Cages',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1IDC4a50lfFhEtKUzNP-0fAAq8UtP_1Kli0rBX9pMLg&s=10',
        alt: 'Heavy gauge steel power squat rack with safety arms',
        desc: 'Reinforced steel cages equipped with safety spotter arms, multi-grip pull-up bars, and j-cups for secure squats.'
    },
    {
        tag: 'Resistance',
        title: 'Pin-Loaded Weight Machines',
        image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=700&q=80',
        alt: 'Pin-selected weight machines and cable crossover station',
        desc: 'Selectorized cable towers, lat pulldowns, leg press machines, and chest presses for targeted muscle isolation.'
    },
    {
        tag: 'Lifting Benches',
        title: 'Adjustable Gym Benches',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt2kiE6_lOxkha4VqDaamOS8Nak3DLXavJNYBUxJif3Q&s=10',
        alt: 'Adjustable incline, flat, and decline workout benches',
        desc: 'Commercial incline, decline, and flat benches upholstered with tear-resistant, high-grip padding.'
    },
    {
        tag: 'Facility',
        title: 'Modern Gym Interior',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80',
        alt: 'Panoramic view of clean, modern, spacious fitness facility interior',
        desc: 'Brightly lit training arena with dedicated functional turf, rubber acoustic flooring, and spacious aisles.'
    }
];

export default function AboutEquipment() {
    return (
        <section className="equipment-gallery-section">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">World-Class Gear</span>
                    <h2 className="section-title">Our Gym <span>Equipment Gallery</span></h2>
                    <p className="section-subtitle">
                        Take a look at the commercial-grade equipment and training zones available for all FitClub members.
                    </p>
                </div>

                <div className="equipment-grid">
                    {equipmentItems.map((item) => (
                        <div className="equipment-card" key={item.title}>
                            <div className="equipment-img-wrapper">
                                <span className="equipment-tag">{item.tag}</span>
                                <img src={item.image} alt={item.alt} />
                            </div>
                            <div className="equipment-content">
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
