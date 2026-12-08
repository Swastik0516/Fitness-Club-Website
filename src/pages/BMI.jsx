import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/BMI.css';

const DEFAULT_GUIDANCE =
    'Fill in your height and weight above and click "Calculate BMI" to see your personalized classification and recommendations.';

export default function BmiPage() {
    const [unit, setUnit] = useState('metric');
    const [heightCm, setHeightCm] = useState('');
    const [weightKg, setWeightKg] = useState('');
    const [heightFt, setHeightFt] = useState('');
    const [heightIn, setHeightIn] = useState('');
    const [weightLbs, setWeightLbs] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [result, setResult] = useState({
        score: '--',
        category: 'Enter Details Above',
        categoryClass: '',
        guidance: DEFAULT_GUIDANCE,
        markerPercent: 0
    });

    const resultPanelRef = useRef(null);

    useEffect(() => {
        document.title = 'FitnessClub | Interactive BMI Calculator';
    }, []);

    function switchUnit(nextUnit) {
        setUnit(nextUnit);
        setErrorMsg('');
    }

    function handleCalculate(e) {
        e.preventDefault();
        setErrorMsg('');
        let bmi = 0;

        if (unit === 'metric') {
            const cm = parseFloat(heightCm);
            const kg = parseFloat(weightKg);

            if (!cm || isNaN(cm) || cm <= 0) {
                setErrorMsg('Please enter a valid positive height in centimetres (e.g. 175 cm).');
                return;
            }
            if (cm < 50 || cm > 260) {
                setErrorMsg('Please enter a realistic height between 50 cm and 260 cm.');
                return;
            }
            if (!kg || isNaN(kg) || kg <= 0) {
                setErrorMsg('Please enter a valid positive weight in kilograms (e.g. 70 kg).');
                return;
            }
            if (kg < 20 || kg > 350) {
                setErrorMsg('Please enter a realistic weight between 20 kg and 350 kg.');
                return;
            }

            const heightMeters = cm / 100;
            bmi = kg / (heightMeters * heightMeters);
        } else {
            const feet = parseFloat(heightFt);
            const inches = parseFloat(heightIn) || 0;
            const lbs = parseFloat(weightLbs);

            if (!feet || isNaN(feet) || feet <= 0) {
                setErrorMsg('Please enter a valid height in feet (e.g. 5 ft).');
                return;
            }
            if (inches < 0 || inches >= 12) {
                setErrorMsg('Inches should be between 0 and 11.');
                return;
            }
            const totalInches = feet * 12 + inches;
            if (totalInches < 24 || totalInches > 100) {
                setErrorMsg('Please enter a realistic height between 2 ft and 8 ft.');
                return;
            }
            if (!lbs || isNaN(lbs) || lbs <= 0) {
                setErrorMsg('Please enter a valid positive weight in pounds (e.g. 160 lbs).');
                return;
            }
            if (lbs < 45 || lbs > 750) {
                setErrorMsg('Please enter a realistic weight between 45 lbs and 750 lbs.');
                return;
            }

            bmi = (lbs * 703) / (totalInches * totalInches);
        }

        let category = '';
        let categoryClass = '';
        let guidance = '';

        if (bmi < 18.5) {
            category = 'Underweight';
            categoryClass = 'category-underweight';
            guidance =
                'Your BMI suggests you may be underweight for your height. Focusing on nutrient-dense calorie surplus and progressive resistance training can help build healthy muscle mass.';
        } else if (bmi < 25.0) {
            category = 'Normal Weight';
            categoryClass = 'category-normal';
            guidance =
                'Your BMI is in the normal, healthy range for adults. Maintain your vitality through a balanced diet, consistent cardiovascular activity, and regular strength training.';
        } else if (bmi < 30.0) {
            category = 'Overweight';
            categoryClass = 'category-overweight';
            guidance =
                'Your BMI falls into the overweight category. Combining structured cardiovascular workouts with strength training and mindful caloric moderation can help improve physical conditioning.';
        } else {
            category = 'Obesity';
            categoryClass = 'category-obesity';
            guidance =
                'Your BMI indicates obesity. Establishing sustainable daily movement habits, low-impact cardio, and consulting with a health specialist or certified trainer is recommended.';
        }

        let percent = ((bmi - 15) / (40 - 15)) * 100;
        percent = Math.max(3, Math.min(97, percent));

        setResult({
            score: bmi.toFixed(1),
            category,
            categoryClass,
            guidance,
            markerPercent: percent
        });

        if (resultPanelRef.current) {
            resultPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    function handleReset() {
        setHeightCm('');
        setWeightKg('');
        setHeightFt('');
        setHeightIn('');
        setWeightLbs('');
        setErrorMsg('');
        setResult({
            score: '--',
            category: 'Enter Details Above',
            categoryClass: '',
            guidance: DEFAULT_GUIDANCE,
            markerPercent: 0
        });
    }

    return (
        <Layout>
            <section
                className="page-banner"
                style={{
                    background:
                        "linear-gradient(rgba(10, 10, 13, 0.8), rgba(10, 10, 13, 0.92)), url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat",
                    padding: '70px 0',
                    textAlign: 'center',
                    borderBottom: '1px solid var(--border-subtle)'
                }}
            >
                <div className="container">
                    <span className="section-tag">Body Mass Index</span>
                    <h1 style={{ fontSize: '42px', textTransform: 'uppercase', marginBottom: '12px' }}>
                        BMI <span>Calculator</span>
                    </h1>
                    <p style={{ fontSize: '17px', maxWidth: '650px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Use our verified body mass screening calculator to gauge your weight-to-height ratio with metric or imperial measurements.
                    </p>
                </div>
            </section>

            <section className="bmi-page-section">
                <div className="container">
                    <div className="bmi-layout">
                        <div className="bmi-card">
                            <div className="bmi-card-header">
                                <h2>Enter Your Measurements</h2>
                                <p>Choose your preferred measurement system and enter your physical stats below.</p>
                            </div>

                            <div className="unit-toggle-wrapper">
                                <button
                                    type="button"
                                    className={`unit-btn${unit === 'metric' ? ' active' : ''}`}
                                    id="metricBtn"
                                    onClick={() => switchUnit('metric')}
                                >
                                    Metric (cm / kg)
                                </button>
                                <button
                                    type="button"
                                    className={`unit-btn${unit === 'imperial' ? ' active' : ''}`}
                                    id="imperialBtn"
                                    onClick={() => switchUnit('imperial')}
                                >
                                    Imperial (ft, in / lbs)
                                </button>
                            </div>

                            {unit === 'metric' ? (
                                <div id="metricInputs">
                                    <div className="form-row">
                                        <div className="form-field">
                                            <label htmlFor="heightCm">Height</label>
                                            <div className="input-with-unit">
                                                <input
                                                    type="number"
                                                    id="heightCm"
                                                    placeholder="e.g. 175"
                                                    min="50"
                                                    max="260"
                                                    step="0.5"
                                                    value={heightCm}
                                                    onChange={(e) => {
                                                        setHeightCm(e.target.value);
                                                        setErrorMsg('');
                                                    }}
                                                />
                                                <span className="unit-label">cm</span>
                                            </div>
                                        </div>

                                        <div className="form-field">
                                            <label htmlFor="weightKg">Weight</label>
                                            <div className="input-with-unit">
                                                <input
                                                    type="number"
                                                    id="weightKg"
                                                    placeholder="e.g. 70"
                                                    min="20"
                                                    max="350"
                                                    step="0.5"
                                                    value={weightKg}
                                                    onChange={(e) => {
                                                        setWeightKg(e.target.value);
                                                        setErrorMsg('');
                                                    }}
                                                />
                                                <span className="unit-label">kg</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div id="imperialInputs">
                                    <div className="form-row">
                                        <div className="form-field">
                                            <label htmlFor="heightFt">Height (Feet)</label>
                                            <div className="input-with-unit">
                                                <input
                                                    type="number"
                                                    id="heightFt"
                                                    placeholder="e.g. 5"
                                                    min="2"
                                                    max="8"
                                                    value={heightFt}
                                                    onChange={(e) => {
                                                        setHeightFt(e.target.value);
                                                        setErrorMsg('');
                                                    }}
                                                />
                                                <span className="unit-label">ft</span>
                                            </div>
                                        </div>

                                        <div className="form-field">
                                            <label htmlFor="heightIn">Height (Inches)</label>
                                            <div className="input-with-unit">
                                                <input
                                                    type="number"
                                                    id="heightIn"
                                                    placeholder="e.g. 10"
                                                    min="0"
                                                    max="11"
                                                    value={heightIn}
                                                    onChange={(e) => {
                                                        setHeightIn(e.target.value);
                                                        setErrorMsg('');
                                                    }}
                                                />
                                                <span className="unit-label">in</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-field">
                                            <label htmlFor="weightLbs">Weight</label>
                                            <div className="input-with-unit">
                                                <input
                                                    type="number"
                                                    id="weightLbs"
                                                    placeholder="e.g. 160"
                                                    min="45"
                                                    max="750"
                                                    step="0.5"
                                                    value={weightLbs}
                                                    onChange={(e) => {
                                                        setWeightLbs(e.target.value);
                                                        setErrorMsg('');
                                                    }}
                                                />
                                                <span className="unit-label">lbs</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="bmi-error-msg" id="bmiErrorMsg">{errorMsg}</div>

                            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                                <button type="button" className="btn" id="calculateBmiBtn" onClick={handleCalculate}>
                                    Calculate BMI
                                </button>
                                <button type="button" className="btn btn-secondary" id="resetBmiBtn" onClick={handleReset}>
                                    Reset
                                </button>
                            </div>
                        </div>

                        <div className="bmi-result-card" id="bmiResultCard" ref={resultPanelRef}>
                            <div className="bmi-result-header">
                                <h3>Your Result</h3>
                            </div>

                            <div className="bmi-score-display">
                                <div className="bmi-score-label">Body Mass Index</div>
                                <div className="bmi-score-value" id="bmiScore">{result.score}</div>
                                <div>
                                    <span
                                        className={`bmi-category-badge${result.categoryClass ? ' ' + result.categoryClass : ''}`}
                                        id="bmiCategoryBadge"
                                    >
                                        {result.category}
                                    </span>
                                </div>
                            </div>

                            <div className="bmi-visual-meter">
                                <div className="bmi-range-bar">
                                    <div
                                        className="bmi-marker"
                                        id="bmiMarker"
                                        style={{ left: `${result.markerPercent}%` }}
                                    ></div>
                                </div>
                                <div className="bmi-scale-labels">
                                    <span>Underweight (&lt;18.5)</span>
                                    <span>Normal (18.5–24.9)</span>
                                    <span>Overweight (25–29.9)</span>
                                    <span>Obese (30+)</span>
                                </div>
                            </div>

                            <div className="bmi-guidance-box" id="bmiGuidanceText">
                                {result.guidance}
                            </div>

                            <div>
                                <Link to="/services" className="btn btn-outline btn-block">
                                    Explore Training Programs &rarr;
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="bmi-disclaimer-card">
                        <h4><span>&#9888;</span> Important Clinical & Health Notice</h4>
                        <ul>
                            <li>
                                <strong>Screening Measure:</strong> Body Mass Index (BMI) is a statistical screening measure calculated from height and weight; it is not a medical diagnosis or a substitute for professional healthcare evaluation.
                            </li>
                            <li>
                                <strong>Muscle vs. Fat:</strong> BMI does not directly measure body fat percentage or body composition. Highly active individuals and athletes with significant muscle mass may record higher BMI scores without excess body fat.
                            </li>
                            <li>
                                <strong>Age Interpretation:</strong> Standard adult BMI categories are intended strictly for non-pregnant adults aged 18 and older. They are not interpreted in the same way for children or teenagers, who use age-and-gender-specific growth percentiles.
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
