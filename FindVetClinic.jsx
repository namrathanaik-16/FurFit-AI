import React, { useState, useEffect } from 'react';
import './FindVetClinic.css';

function FindVetClinic() {
    const [vets, setVets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [userLocation, setUserLocation] = useState(null);

    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371; // Radius of the earth in km
        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLon = (lon2 - lon1) * (Math.PI / 180);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c; // Distance in km
        return distance;
    };

    const fetchVets = (lat, lon) => {
        setLoading(true);
        setError(null);

        // Using OpenStreetMap's Overpass API to find veterinary clinics within ~15km
        const query = `
            [out:json];
            (
              node["amenity"="veterinary"](around:15000,${lat},${lon});
              way["amenity"="veterinary"](around:15000,${lat},${lon});
            );
            out center;
        `;
        const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch from Overpass API');
                return res.json();
            })
            .then(data => {
                const results = data.elements.map(el => {
                    const elLat = el.lat || el.center?.lat;
                    const elLon = el.lon || el.center?.lon;

                    return {
                        id: el.id,
                        name: el.tags?.name || 'Veterinary Clinic',
                        phone: el.tags?.phone || 'Phone not available',
                        website: el.tags?.website || '',
                        address: `${el.tags?.['addr:street'] || ''} ${el.tags?.['addr:housenumber'] || ''}`.trim() || 'Address not listed',
                        lat: elLat,
                        lon: elLon,
                        distance: calculateDistance(lat, lon, elLat, elLon)
                    };
                });

                // Sort by nearest
                results.sort((a, b) => a.distance - b.distance);
                setVets(results);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Failed to find clinics nearby. Please try again later.');
                setLoading(false);
            });
    };

    const handleLocateMe = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.');
            return;
        }

        setLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setUserLocation({ lat: latitude, lon: longitude });
                fetchVets(latitude, longitude);
            },
            (error) => {
                console.error(error);
                setError('Unable to retrieve your location. Please ensure location permissions are granted.');
                setLoading(false);
            }
        );
    };

    return (
        <div className="find-vet-container fade-in">
            <div className="find-vet-header card">
                <h2><span className="icon">🏥</span> Find Nearby Vet Clinics</h2>
                <p>We'll use your current location to find the nearest veterinary services.</p>

                {!userLocation && !loading && (
                    <button className="btn-primary mt-4 locate-btn" onClick={handleLocateMe}>
                        <span className="icon">📍</span> Use My Current Location
                    </button>
                )}
            </div>

            {loading && (
                <div className="vet-loading card">
                    <div className="spinner">🔄</div>
                    <p>Searching for clinics near you...</p>
                </div>
            )}

            {error && (
                <div className="vet-error card">
                    <span className="icon alert-icon">⚠️</span>
                    <p>{error}</p>
                    <button className="btn-secondary mt-2" onClick={handleLocateMe}>Try Again</button>
                </div>
            )}

            {vets.length > 0 && !loading && (
                <div className="vets-results-list">
                    <h3 className="results-title">Found {vets.length} Clinics Near You</h3>
                    <div className="vets-grid">
                        {vets.map(vet => (
                            <div key={vet.id} className="vet-result-card card">
                                <div className="vet-card-header">
                                    <h4>{vet.name}</h4>
                                    <span className="distance-badge">{vet.distance.toFixed(1)} km</span>
                                </div>
                                <div className="vet-card-body">
                                    <p className="vet-detail"><span className="icon">📍</span> {vet.address}</p>
                                    <p className="vet-detail"><span className="icon">📞</span> {vet.phone}</p>
                                </div>
                                <div className="vet-card-footer">
                                    <a
                                        href={`https://www.google.com/maps/dir/?api=1&destination=${vet.lat},${vet.lon}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary map-btn"
                                    >
                                        Get Directions
                                    </a>
                                    {vet.website && (
                                        <a href={vet.website} target="_blank" rel="noopener noreferrer" className="text-btn">Website</a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {vets.length === 0 && userLocation && !loading && !error && (
                <div className="vet-empty card">
                    <span className="empty-icon">🏜️</span>
                    <h3>No clinics found</h3>
                    <p>We couldn't find any veterinary clinics within a 15km radius of your location.</p>
                </div>
            )}
        </div>
    );
}

export default FindVetClinic;
