import { useEffect, useRef, useState } from 'react';

// Sample bar data — in a real app this would come from a maps API
const SAMPLE_BARS = [
  { id: 1, name: "The Purple Lounge", lat: 40.7128, lng: -74.006, type: "Bar" },
  { id: 2, name: "Blue Moon Tavern", lat: 40.714, lng: -74.001, type: "Pub" },
  { id: 3, name: "Golden Hour Bar", lat: 40.711, lng: -74.01, type: "Bar" },
  { id: 4, name: "Midnight Cocktails", lat: 40.715, lng: -74.008, type: "Cocktail Bar" },
  { id: 5, name: "The Tap Room", lat: 40.709, lng: -74.003, type: "Brewery" },
];

export default function NearbyMap() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [locationError, setLocationError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let lat = 40.7128;
    let lng = -74.006;

    async function initMap(centerLat, centerLng) {
      // Dynamically import Leaflet so it only loads on this page
      const L = (await import('leaflet')).default;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      const map = L.map(mapRef.current).setView([centerLat, centerLng], 14);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
      }).addTo(map);

      // User marker
      const userIcon = L.divIcon({
        html: '<div style="background:#6c3fc5;width:16px;height:16px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>',
        className: '',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      L.marker([centerLat, centerLng], { icon: userIcon })
        .addTo(map)
        .bindPopup('<b>📍 You are here</b>')
        .openPopup();

      // Bar markers
      const barIcon = L.divIcon({
        html: '<div style="background:#f5c518;width:30px;height:30px;border-radius:50%;border:3px solid #4c1d95;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,0.3)">🍺</div>',
        className: '',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      // Offset sample bars around center for demo
      SAMPLE_BARS.forEach((bar, i) => {
        const angle = (i / SAMPLE_BARS.length) * Math.PI * 2;
        const radius = 0.005 + (i % 2) * 0.003;
        const barLat = centerLat + Math.cos(angle) * radius;
        const barLng = centerLng + Math.sin(angle) * radius;

        L.marker([barLat, barLng], { icon: barIcon })
          .addTo(map)
          .bindPopup(`<b>${bar.name}</b><br/><span style="color:#6b7280">${bar.type}</span>`);
      });

      setLoading(false);
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          lat = pos.coords.latitude;
          lng = pos.coords.longitude;
          initMap(lat, lng);
        },
        () => {
          setLocationError('Location access denied. Showing a sample area.');
          initMap(lat, lng);
        }
      );
    } else {
      setLocationError('Geolocation not supported. Showing a sample area.');
      initMap(lat, lng);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Nearby Bars</h1>
        <p>Bars &amp; venues in your area 🗺️</p>
      </div>

      {locationError && (
        <div
          className="card"
          style={{ background: '#fef9c3', borderLeft: '4px solid var(--yellow)' }}
        >
          <p style={{ fontSize: 13, color: '#854d0e' }}>ℹ️ {locationError}</p>
        </div>
      )}

      <div className="map-container" ref={mapRef}>
        {loading && (
          <div
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
              fontSize: 14,
            }}
          >
            Loading map…
          </div>
        )}
      </div>

      <div className="card">
        <div className="log-section-title">🍺 Nearby Venues</div>
        {SAMPLE_BARS.map((bar) => (
          <div key={bar.id} className="tip-item">
            <span className="tip-emoji">📍</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{bar.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{bar.type}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
