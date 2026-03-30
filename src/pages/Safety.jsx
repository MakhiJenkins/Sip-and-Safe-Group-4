import { useState } from 'react';

const EMERGENCY_NUMBER = '911';

const CONTACTS = [
  { label: 'Emergency Services', number: '911', emoji: '🚨' },
  { label: 'National Crisis Line', number: '988', emoji: '💙' },
  { label: 'Poison Control', number: '1-800-222-1222', emoji: '☎️' },
];

export default function Safety() {
  const [calling, setCalling] = useState(false);

  function handleEmergency() {
    setCalling(true);
    window.location.href = `tel:${EMERGENCY_NUMBER}`;
    setTimeout(() => setCalling(false), 3000);
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Safety</h1>
        <p>Your safety is our top priority 🛡️</p>
      </div>

      {/* Emergency Call */}
      <div className="card" style={{ background: '#fff5f5', border: '2px solid #fecaca' }}>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
          If you or someone around you is in danger or feeling unsafe, tap the button below to immediately call emergency services.
        </p>
        <button className="emergency-btn" onClick={handleEmergency} disabled={calling}>
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
          </svg>
          {calling ? 'Calling…' : 'Call 911 Now'}
        </button>
      </div>

      {/* Emergency Contacts */}
      <div className="card">
        <div className="log-section-title">📞 Emergency Contacts</div>
        {CONTACTS.map((c) => (
          <div key={c.label} className="tip-item" style={{ alignItems: 'center' }}>
            <span className="tip-emoji">{c.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{c.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.number}</div>
            </div>
            <a
              href={`tel:${c.number}`}
              className="btn btn-outline btn-sm"
              style={{ textDecoration: 'none' }}
            >
              Call
            </a>
          </div>
        ))}
      </div>

      {/* Safety Tips */}
      <div className="card">
        <div className="log-section-title">🛡️ Safety Tips</div>
        <div className="tip-item">
          <span className="tip-emoji">👫</span>
          <span className="tip-text">Always go out with a trusted friend and look out for each other.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">🚖</span>
          <span className="tip-text">Plan your ride home before you start drinking — use a rideshare or designated driver.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">📱</span>
          <span className="tip-text">Keep your phone charged and share your location with a trusted contact.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">🥂</span>
          <span className="tip-text">Never leave your drink unattended and don&apos;t accept drinks from strangers.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">🛑</span>
          <span className="tip-text">Know your limits and feel empowered to say no. It&apos;s your night!</span>
        </div>
      </div>
    </div>
  );
}
