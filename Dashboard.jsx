import React from 'react';
import './Dashboard.css';

function Dashboard({ analyses, onUploadClick, onNavigateToVets }) {
    const weightAnalysis = analyses?.weight;
    const tickAnalysis = analyses?.ticks;
    const rashAnalysis = analyses?.rashes;

    const getScalePosition = (risk) => {
        switch (risk) {
            case 'Underweight': return '10%';
            case 'Ideal': return '30%';
            case 'Overweight': return '65%';
            case 'Obese': return '90%';
            default: return '50%';
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-grid">

                {/* Left Column Widgets */}
                <div className="dashboard-column">
                    {/* Body Condition Analysis */}
                    {weightAnalysis ? (
                        <div className="card widget body-condition-widget">
                            <h3 className="widget-title">Body Condition Analysis</h3>

                            <div className={`risk-banner ${weightAnalysis.result.risk.toLowerCase()}`}>
                                <span className="risk-label">Obesity Risk:</span>
                                <span className="risk-value">{weightAnalysis.result.risk}</span>
                            </div>

                            <div className="stats-container">
                                <h4 className="section-subtitle">Health Stats</h4>
                                <div className="stat-row">
                                    <span className="stat-label">Health Score:</span>
                                    <span className="stat-value highlight">{weightAnalysis.result.score} / 100</span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">Weight Trend:</span>
                                    <span className="stat-value trend-up">{weightAnalysis.result.trend} this month</span>
                                </div>
                                <div className="stat-row recommendation">
                                    <span className="stat-label">Recommendation:</span>
                                    <span className="stat-value">Increase daily exercise & adjust diet. <span className="icon-check">✅</span></span>
                                </div>
                            </div>

                            <div className="chart-container">
                                <h4 className="section-subtitle">Body Condition Chart</h4>
                                <div className="condition-scale">
                                    <div className="scale-bar">
                                        <div className="scale-segment under"></div>
                                        <div className="scale-segment ideal"></div>
                                        <div className="scale-segment over1"></div>
                                        <div className="scale-segment over2"></div>
                                        <div className="scale-segment obese"></div>
                                        <div className="scale-marker" style={{ left: getScalePosition(weightAnalysis.result.risk) }}>
                                            <div className="marker-label">{weightAnalysis.result.risk}</div>
                                        </div>
                                    </div>
                                    <div className="scale-labels">
                                        <span>Underweight</span>
                                        <span>Ideal</span>
                                        <span>Overweight</span>
                                        <span>Obese</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="card widget empty-scan-widget">
                            <h3 className="widget-title">Body Condition Analysis</h3>
                            <div className="empty-state">
                                <span className="empty-icon">⚖️</span>
                                <p>No body condition scan run yet.</p>
                                <p className="empty-subtext">Upload a photo to see your pet's obesity risk and health score.</p>
                                <button className="btn-primary mt-4" onClick={() => onUploadClick('weight')}>Upload Photo</button>
                            </div>
                        </div>
                    )}

                    {/* Health Score History */}
                    <div className="card widget history-widget">
                        <h3 className="widget-title">Health Score History</h3>
                        <div className="mock-chart">
                            <svg viewBox="0 0 300 120" className="line-chart">
                                {/* Grid Lines */}
                                <line x1="0" y1="20" x2="300" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                                <line x1="0" y1="50" x2="300" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                                <line x1="0" y1="80" x2="300" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                                <line x1="0" y1="110" x2="300" y2="110" stroke="#f1f5f9" strokeWidth="1" />

                                {/* Data Line and Area */}
                                <path d="M 20 20 L 100 40 L 180 60 L 260 90" fill="none" stroke="var(--primary-color)" strokeWidth="3" />
                                <path d="M 20 20 L 100 40 L 180 60 L 260 90 L 260 120 L 20 120 Z" fill="rgba(43, 120, 197, 0.1)" />

                                {/* Data Points */}
                                <circle cx="20" cy="20" r="5" fill="var(--primary-color)" />
                                <circle cx="100" cy="40" r="5" fill="var(--primary-color)" />
                                <circle cx="180" cy="60" r="5" fill="var(--primary-color)" />
                                <circle cx="260" cy="90" r="5" fill="var(--primary-color)" />

                                {/* Current Label Point */}
                                <foreignObject x="220" y="65" width="80" height="24">
                                    <div className="chart-tooltip">Currently: {weightAnalysis ? weightAnalysis.result.score : '--'}</div>
                                </foreignObject>
                            </svg>
                            <div className="chart-x-axis">
                                <span>Jan</span>
                                <span>Feb</span>
                                <span>Mar</span>
                                <span>Apr</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column Widgets */}
                <div className="dashboard-column">

                    {/* Tick Scan Widget */}
                    {tickAnalysis ? (
                        <div className="card widget scan-result-widget">
                            <h3 className="widget-title">Tick Scan Results</h3>
                            <div className="scan-image-wrapper">
                                <img src={tickAnalysis.imageUrl} alt="Scan Result" className="scan-image" />
                            </div>
                            <div className="scan-details">
                                <div className={`scan-alert ${tickAnalysis.result.risk.includes('High') ? 'high' : 'medium'}`}>
                                    <strong>{tickAnalysis.result.risk}:</strong> {tickAnalysis.result.detected}
                                </div>
                                <ul className="scan-advice-list">
                                    {tickAnalysis.result.accuracy && (
                                        <li><span className="icon-info">🎯</span> <strong>AI Confidence:</strong> {tickAnalysis.result.accuracy}</li>
                                    )}
                                    {tickAnalysis.result.urgency && (
                                        <li><span className="icon-alert">⚠️</span> <strong>Urgency:</strong> {tickAnalysis.result.urgency}</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="card widget empty-scan-widget">
                            <h3 className="widget-title">Tick Scan</h3>
                            <div className="empty-state">
                                <span className="empty-icon">🕷️</span>
                                <p>No tick scans run yet.</p>
                                <button className="btn-primary mt-4" onClick={() => onUploadClick('ticks')}>Scan Photo</button>
                            </div>
                        </div>
                    )}

                    {/* Rash Scan Widget */}
                    {rashAnalysis ? (
                        <div className="card widget scan-result-widget mt-4">
                            <h3 className="widget-title">Skin & Rash Scan Results</h3>
                            <div className="scan-image-wrapper">
                                <img src={rashAnalysis.imageUrl} alt="Scan Result" className="scan-image" />
                            </div>
                            <div className="scan-details">
                                <div className={`scan-alert ${rashAnalysis.result.risk.includes('High') ? 'high' : 'medium'}`}>
                                    <strong>{rashAnalysis.result.risk}:</strong> {rashAnalysis.result.detected}
                                </div>
                                <ul className="scan-advice-list">
                                    {rashAnalysis.result.accuracy && (
                                        <li><span className="icon-info">🎯</span> <strong>AI Confidence:</strong> {rashAnalysis.result.accuracy}</li>
                                    )}
                                    {rashAnalysis.result.advice && (
                                        <li><span className="icon-info">ℹ️</span> <strong>Advice:</strong> {rashAnalysis.result.advice}</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="card widget empty-scan-widget mt-4">
                            <h3 className="widget-title">Skin & Rash Scan</h3>
                            <div className="empty-state">
                                <span className="empty-icon">🩹</span>
                                <p>No rash scans run yet.</p>
                                <button className="btn-primary mt-4" onClick={() => onUploadClick('rashes')}>Scan Photo</button>
                            </div>
                        </div>
                    )}

                    {/* Vets Widget */}
                    <div className="card widget vets-widget">
                        <div className="widget-header">
                            <h3 className="widget-title">Find Nearby Vet Clinics</h3>
                            <button className="text-btn" onClick={onNavigateToVets}>More &gt;</button>
                        </div>

                        <ul className="vets-list">
                            <li className="vet-item">
                                <span className="vet-icon red">🏥</span>
                                <div className="vet-info">
                                    <span className="vet-name">Paws & Claws Animal Hospital</span>
                                    <span className="vet-distance">1.2 km away</span>
                                </div>
                            </li>
                            <li className="vet-item">
                                <span className="vet-icon green">⚕️</span>
                                <div className="vet-info">
                                    <span className="vet-name">Happy Tails Veterinary Clinic</span>
                                    <span className="vet-distance">2.5 km away</span>
                                </div>
                            </li>
                        </ul>

                        <button className="btn-primary w-full mt-4" onClick={onNavigateToVets}>Find Clinics Near Me</button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;
