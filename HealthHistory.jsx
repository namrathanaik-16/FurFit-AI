import React from 'react';
import './HealthHistory.css';

function HealthHistory({ analyses, onBackClick }) {
    // Collect all completed analyses into an array
    const historyItems = [];

    if (analyses.weight && analyses.weight.result) {
        historyItems.push(analyses.weight);
    }
    if (analyses.ticks && analyses.ticks.result) {
        historyItems.push(analyses.ticks);
    }
    if (analyses.rashes && analyses.rashes.result) {
        historyItems.push(analyses.rashes);
    }

    // Sort by most recent first
    historyItems.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const renderResultDetails = (item) => {
        if (item.category === 'weight') {
            return (
                <div className="history-details-grid">
                    <div className="detail-item"><span className="label">Risk Level:</span> <span className={`value risk-${item.result.risk.toLowerCase()}`}>{item.result.risk}</span></div>
                    <div className="detail-item"><span className="label">Score:</span> <span className="value">{item.result.score}/100</span></div>
                    <div className="detail-item"><span className="label">Trend:</span> <span className="value">{item.result.trend}</span></div>
                    <div className="detail-item"><span className="label">AI Confidence:</span> <span className="value">{item.result.accuracy}</span></div>
                </div>
            );
        } else if (item.category === 'ticks') {
            return (
                <div className="history-details-grid">
                    <div className="detail-item full-width"><span className="label">Detected:</span> <span className="value highlight">{item.result.detected}</span></div>
                    <div className="detail-item"><span className="label">Risk Level:</span> <span className={`value risk-${item.result.risk.replace(' ', '-').toLowerCase()}`}>{item.result.risk}</span></div>
                    <div className="detail-item"><span className="label">Urgency:</span> <span className="value alert-text">{item.result.urgency}</span></div>
                    <div className="detail-item"><span className="label">AI Confidence:</span> <span className="value">{item.result.accuracy}</span></div>
                </div>
            );
        } else if (item.category === 'rashes') {
            return (
                <div className="history-details-grid">
                    <div className="detail-item full-width"><span className="label">Detected:</span> <span className="value highlight">{item.result.detected}</span></div>
                    <div className="detail-item"><span className="label">Risk Level:</span> <span className={`value risk-${item.result.risk.replace(' ', '-').toLowerCase()}`}>{item.result.risk}</span></div>
                    <div className="detail-item full-width"><span className="label">Advice:</span> <span className="value">{item.result.advice}</span></div>
                    <div className="detail-item"><span className="label">AI Confidence:</span> <span className="value">{item.result.accuracy}</span></div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="health-history-container fade-in">
            <div className="history-header">
                <h2><span className="icon">📋</span> Complete Health Record</h2>
                <button className="btn-secondary back-btn" onClick={onBackClick}>
                    ← Back to Dashboard
                </button>
            </div>

            {historyItems.length === 0 ? (
                <div className="history-empty card">
                    <div className="empty-icon">📁</div>
                    <h3>No Records Found</h3>
                    <p>You haven't completed any health scans yet. Upload a photo from the Dashboard to get started.</p>
                </div>
            ) : (
                <div className="history-list">
                    {historyItems.map((item, index) => (
                        <div key={index} className="history-card card">
                            <div className="history-card-header">
                                <h3>{item.category.charAt(0).toUpperCase() + item.category.slice(1)} Scan</h3>
                                <span className="history-date">{formatDate(item.timestamp)}</span>
                            </div>

                            <div className="history-card-body">
                                <div className="history-image-col">
                                    <img src={item.imageUrl} alt={`${item.category} scan`} className="history-image" />
                                </div>
                                <div className="history-details-col">
                                    {renderResultDetails(item)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default HealthHistory;
