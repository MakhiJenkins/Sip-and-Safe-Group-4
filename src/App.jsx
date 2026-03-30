import { useState } from 'react';
import { DrinkProvider, useDrink } from './context/DrinkContext';
import LogIntake from './pages/LogIntake';
import Overview from './pages/Overview';
import NearbyMap from './pages/NearbyMap';
import Safety from './pages/Safety';
import './App.css';

// ---- Icons ----
function IconDrink({ active }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15a2.25 2.25 0 01-2.25 2.25h-11.1A2.25 2.25 0 014.2 15m15.6 0l-1.35-3.375m-13.5 0L4.2 15m15.6 0H4.2" />
    </svg>
  );
}

function IconChart({ active }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  );
}

function IconMap({ active }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
    </svg>
  );
}

function IconPhone({ active }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={active ? 2.5 : 2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

// ---- Warning Modal ----
function WarningModal() {
  const { showWarning, dismissWarning } = useDrink();
  if (!showWarning) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="warning-title">
      <div className="modal-box">
        <div className="modal-icon">⚠️</div>
        <h2 id="warning-title">Heads Up!</h2>
        <p>
          You&apos;ve had <strong>5 or more high-alcohol drinks</strong> with no water logged.
          Please hydrate and pace yourself to have a safe night! 💧
        </p>
        <button className="btn btn-blue btn-full" style={{ marginBottom: 10 }} onClick={dismissWarning}>
          💧 I&apos;ll drink some water
        </button>
        <button className="btn btn-outline btn-full" onClick={dismissWarning}>
          Dismiss
        </button>
      </div>
    </div>
  );
}

// ---- Main App ----
const TABS = [
  { id: 'log', label: 'Log', icon: (a) => <IconDrink active={a} /> },
  { id: 'overview', label: 'Overview', icon: (a) => <IconChart active={a} /> },
  { id: 'map', label: 'Map', icon: (a) => <IconMap active={a} /> },
  { id: 'safety', label: 'Safety', icon: (a) => <IconPhone active={a} />, emergency: true },
];

function today() {
  return new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function AppInner() {
  const [activeTab, setActiveTab] = useState('log');

  return (
    <div className="app-shell">
      {/* App Header */}
      <header className="app-header">
        <div className="app-header-logo">
          <span>🥂 Sip &amp; Safe</span>
        </div>
        <span className="app-header-date">{today()}</span>
      </header>

      {/* Page Content */}
      {activeTab === 'log' && <LogIntake />}
      {activeTab === 'overview' && <Overview />}
      {activeTab === 'map' && <NearbyMap />}
      {activeTab === 'safety' && <Safety />}

      {/* Bottom Nav */}
      <nav className="bottom-nav" aria-label="Main navigation">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item${activeTab === tab.id ? ' active' : ''}${tab.emergency ? ' emergency' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            aria-current={activeTab === tab.id ? 'page' : undefined}
          >
            {tab.icon(activeTab === tab.id)}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Warning Modal */}
      <WarningModal />
    </div>
  );
}

export default function App() {
  return (
    <DrinkProvider>
      <AppInner />
    </DrinkProvider>
  );
}
