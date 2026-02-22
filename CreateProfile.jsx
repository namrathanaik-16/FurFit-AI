import React, { useState, useRef } from 'react';
import './CreateProfile.css';

function CreateProfile({ onProfileCreated }) {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [breed, setBreed] = useState('');
    const [image, setImage] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 400; // Profile pics can be smaller
                    const scaleSize = MAX_WIDTH / img.width;
                    const width = scaleSize < 1 ? MAX_WIDTH : img.width;
                    const height = scaleSize < 1 ? img.height * scaleSize : img.height;

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);
                    setImage(compressedDataUrl);
                };
                img.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !image) return;

        const newProfile = {
            id: Date.now().toString(),
            name,
            age: age || 'Not specified',
            breed: breed || 'Not specified',
            imageUrl: image,
            history: []
        };

        onProfileCreated(newProfile);
    };

    return (
        <div className="create-profile-container">
            <div className="create-profile-card card">
                <div className="create-profile-header">
                    <div className="logo-icon logo-large">🐾</div>
                    <h2>Welcome to FurFit AI</h2>
                    <p>Let's create a profile for your furry friend to get started.</p>
                </div>

                <form onSubmit={handleSubmit} className="create-profile-form">
                    <div className="form-group">
                        <label className="form-label" htmlFor="petName">Pet's Name</label>
                        <input
                            type="text"
                            id="petName"
                            className="form-input"
                            placeholder="e.g. Max"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="petAge">Age</label>
                            <input
                                type="text"
                                id="petAge"
                                className="form-input"
                                placeholder="e.g. 4 Years"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="petBreed">Breed</label>
                            <input
                                type="text"
                                id="petBreed"
                                className="form-input"
                                placeholder="e.g. Golden Retriever"
                                value={breed}
                                onChange={(e) => setBreed(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Profile Picture</label>
                        <div className="profile-pic-upload" onClick={() => fileInputRef.current.click()}>
                            {image ? (
                                <img src={image} alt="Preview" className="profile-pic-preview" />
                            ) : (
                                <div className="profile-pic-placeholder">
                                    <span className="icon">📷</span>
                                    <span>Upload Photo</span>
                                </div>
                            )}
                        </div>
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            className="hidden-input"
                            onChange={handleFileSelect}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary create-btn"
                        disabled={!name || !image}
                    >
                        Create Profile
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreateProfile;
