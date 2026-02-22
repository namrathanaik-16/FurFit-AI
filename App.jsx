import React, { useState, useEffect } from 'react';
import './index.css';
import SidebarProfile from './components/SidebarProfile';
import UploadModal from './components/UploadModal';
import Dashboard from './components/Dashboard';
import CreateProfile from './components/CreateProfile';
import HealthHistory from './components/HealthHistory';
import FindVetClinic from './components/FindVetClinic';
import DietAndHealthTips from './components/DietAndHealthTips';

function App() {
  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem('v2_furfit_profiles');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeProfileId, setActiveProfileId] = useState(() => {
    const saved = localStorage.getItem('v2_furfit_active_profile');
    return saved ? saved : null;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadCategory, setUploadCategory] = useState('');
  const [isAddingNewPet, setIsAddingNewPet] = useState(false);

  const [analyses, setAnalyses] = useState(() => {
    const saved = localStorage.getItem('v2_furfit_analyses');
    let parsed = saved ? JSON.parse(saved) : {};

    // Purge old dead blob URLs to prevent broken images
    Object.keys(parsed).forEach(profileId => {
      ['weight', 'ticks', 'rashes'].forEach(cat => {
        if (parsed[profileId] && parsed[profileId][cat] && parsed[profileId][cat].imageUrl && parsed[profileId][cat].imageUrl.startsWith('blob:')) {
          parsed[profileId][cat] = null; // Reset that specific scan if it's broken
        }
      });
    });

    return parsed;
  });

  // Persist state changes
  useEffect(() => {
    try {
      localStorage.setItem('v2_furfit_profiles', JSON.stringify(profiles));
    } catch (e) {
      console.warn("Could not save profiles to local storage. Quota may be full.", e);
    }
  }, [profiles]);

  useEffect(() => {
    if (activeProfileId) {
      try {
        localStorage.setItem('v2_furfit_active_profile', activeProfileId);
      } catch (e) { }
    }
  }, [activeProfileId]);

  useEffect(() => {
    try {
      localStorage.setItem('v2_furfit_analyses', JSON.stringify(analyses));
    } catch (e) {
      console.warn("Could not save analyses to local storage. Quota may be full.", e);
      alert("Storage quota exceeded! The app could not save your recent scan. Please 'Reset Profile' to clear storage.");
    }
  }, [analyses]);

  const activeProfile = profiles.find(p => p.id === activeProfileId);

  // If activeProfileId is set but no matching profile is found (corrupted state), clear it
  useEffect(() => {
    if (activeProfileId && profiles.length > 0 && !profiles.find(p => p.id === activeProfileId)) {
      setActiveProfileId(profiles[0].id);
    }
  }, [profiles, activeProfileId]);

  const handleProfileCreated = (newProfile) => {
    setProfiles([...profiles, newProfile]);
    setActiveProfileId(newProfile.id);
    setIsAddingNewPet(false);
  };


  if (profiles.length === 0 || isAddingNewPet) {
    return (
      <div className="app-container">
        {profiles.length > 0 && isAddingNewPet && (
          <button className="btn-secondary" style={{ position: 'absolute', top: 20, right: 20, zIndex: 100 }} onClick={() => setIsAddingNewPet(false)}>
            Cancel Selection
          </button>
        )}
        <CreateProfile onProfileCreated={handleProfileCreated} />
      </div>
    );
  }

  const handleAnalysisComplete = (result, imageUrl, category) => {
    setAnalyses(prev => {
      const currentProfileAnalyses = prev[activeProfileId] || { weight: null, ticks: null, rashes: null };
      return {
        ...prev,
        [activeProfileId]: {
          ...currentProfileAnalyses,
          [category]: { result, imageUrl, category, timestamp: new Date() }
        }
      };
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('v2_furfit_profiles');
    localStorage.removeItem('v2_furfit_active_profile');
    localStorage.removeItem('v2_furfit_analyses');
    setProfiles([]);
    setActiveProfileId(null);
    setAnalyses({});
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-brand">
          <div className="logo-icon">🐾</div>
          <div className="logo-text">
            <h1>FurFit AI</h1>
            <span>Protecting pets before problems begin.</span>
          </div>
        </div>

        <nav className="navbar-links">
          <a href="#" className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('dashboard'); }}>Home</a>
          <a href="#" className={`nav-link ${activeTab === 'history' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('history'); }}>Health History</a>
          <a href="#" className={`nav-link ${activeTab === 'vets' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('vets'); }}>Find Vet Clinic</a>
          <a href="#" className={`nav-link ${activeTab === 'diet' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('diet'); }}>Diet & Health Tips</a>
        </nav>

        <div className="navbar-actions">
          <button className="notification-btn">
            🔔 <span className="badge">4</span>
          </button>
          <div className="user-avatar" onClick={handleLogout} style={{ cursor: 'pointer' }} title="Reset Profile">
            {activeProfile?.imageUrl ? (
              <img src={activeProfile.imageUrl} alt="User Avatar" />
            ) : (
              <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="sidebar">
          <SidebarProfile
            profile={activeProfile}
            allProfiles={profiles}
            activeProfileId={activeProfileId}
            onSwitchProfile={(id) => setActiveProfileId(id)}
            onAddNewPet={() => setIsAddingNewPet(true)}
            onUploadClick={() => { setUploadCategory(''); setUploadModalOpen(true); }}
          />
        </div>

        <div className="dashboard-container">
          {activeTab === 'dashboard' && (
            <Dashboard
              analyses={analyses[activeProfileId] || { weight: null, ticks: null, rashes: null }}
              onUploadClick={(cat) => { setUploadCategory(cat); setUploadModalOpen(true); }}
              onNavigateToVets={() => setActiveTab('vets')}
            />
          )}
          {activeTab === 'history' && (
            <HealthHistory
              analyses={analyses[activeProfileId] || { weight: null, ticks: null, rashes: null }}
              onBackClick={() => setActiveTab('dashboard')}
            />
          )}
          {activeTab === 'vets' && (
            <FindVetClinic />
          )}
          {activeTab === 'diet' && (
            <DietAndHealthTips />
          )}
        </div>
      </main>

      {isUploadModalOpen && (
        <UploadModal
          initialCategory={uploadCategory}
          onClose={() => setUploadModalOpen(false)}
          onAnalysisComplete={handleAnalysisComplete}
        />
      )}
    </div>
  );
}

export default App;
