import React from 'react';
import './SidebarProfile.css';

function SidebarProfile({ profile, allProfiles, activeProfileId, onSwitchProfile, onAddNewPet, onUploadClick }) {
    if (!profile) return null;

    return (
        <div className="sidebar-container">
            {/* Multi-Pet Selector */}
            {allProfiles && allProfiles.length > 0 && (
                <div className="card profile-selector-card">
                    <h3 className="selector-title">Your Pets</h3>
                    <div className="avatar-row">
                        {allProfiles.map(p => (
                            <div
                                key={p.id}
                                className={`avatar-item ${p.id === activeProfileId ? 'active' : ''}`}
                                onClick={() => onSwitchProfile(p.id)}
                                title={`Switch to ${p.name}`}
                            >
                                <img src={p.imageUrl} alt={p.name} />
                            </div>
                        ))}
                        <button className="add-pet-btn" onClick={onAddNewPet} title="Add New Pet">
                            +
                        </button>
                    </div>
                </div>
            )}

            {/* Pet Snapshot Card */}
            <div className="card profile-card">
                <div className="profile-image-wrapper">
                    <img src={profile.imageUrl} alt={profile.name} className="profile-image" />
                </div>

                <div className="profile-details">
                    <h2 className="profile-section-title">Pet Profile</h2>
                    <ul className="profile-info-list">
                        <li><span className="info-label">Name:</span> <span className="info-value">{profile.name}</span></li>
                        <li><span className="info-label">Age:</span> <span className="info-value">{profile.age}</span></li>
                        <li><span className="info-label">Breed:</span> <span className="info-value">{profile.breed}</span></li>
                    </ul>
                </div>

                <button className="btn-primary upload-btn" onClick={onUploadClick}>
                    <span className="icon">📷</span> Upload New Photo
                </button>
            </div>

            {/* Insights & Tips Card */}
            <div className="card insights-card">
                <h3 className="insights-title">
                    <span className="icon">☀️</span> Insights & Tips
                </h3>
                <ul className="insights-list">
                    <li>
                        <span className="icon">🥣</span>
                        <p>Monitor {profile.name}'s diet closely</p>
                    </li>
                    <li>
                        <span className="icon">🐕</span>
                        <p>Regular exercise is key</p>
                    </li>
                    <li>
                        <span className="icon">🦠</span>
                        <p>Check for ticks after walks</p>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default SidebarProfile;
