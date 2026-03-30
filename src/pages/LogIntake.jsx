import { useState } from 'react';
import { useDrink } from '../context/DrinkContext';

const DRINKS_DB = [
  { name: 'Beer (Regular)', emoji: '🍺', abv: 5, abvLevel: 'low', category: 'Beer', serving: '12 oz' },
  { name: 'Beer (Craft IPA)', emoji: '🍺', abv: 7, abvLevel: 'med', category: 'Beer', serving: '12 oz' },
  { name: 'Light Beer', emoji: '🍺', abv: 3.5, abvLevel: 'low', category: 'Beer', serving: '12 oz' },
  { name: 'Hard Seltzer', emoji: '🥂', abv: 5, abvLevel: 'low', category: 'Beer', serving: '12 oz' },
  { name: 'White Wine', emoji: '🍷', abv: 12, abvLevel: 'med', category: 'Wine', serving: '5 oz' },
  { name: 'Red Wine', emoji: '🍷', abv: 13.5, abvLevel: 'med', category: 'Wine', serving: '5 oz' },
  { name: 'Rosé', emoji: '🍷', abv: 11, abvLevel: 'med', category: 'Wine', serving: '5 oz' },
  { name: 'Champagne', emoji: '🥂', abv: 12, abvLevel: 'med', category: 'Wine', serving: '5 oz' },
  { name: 'Vodka Shot', emoji: '🥃', abv: 40, abvLevel: 'high', category: 'Spirit', serving: '1.5 oz' },
  { name: 'Whiskey Shot', emoji: '🥃', abv: 40, abvLevel: 'high', category: 'Spirit', serving: '1.5 oz' },
  { name: 'Tequila Shot', emoji: '🥃', abv: 40, abvLevel: 'high', category: 'Spirit', serving: '1.5 oz' },
  { name: 'Rum Shot', emoji: '🥃', abv: 40, abvLevel: 'high', category: 'Spirit', serving: '1.5 oz' },
  { name: 'Gin & Tonic', emoji: '🍹', abv: 12, abvLevel: 'med', category: 'Cocktail', serving: '8 oz' },
  { name: 'Margarita', emoji: '🍹', abv: 15, abvLevel: 'high', category: 'Cocktail', serving: '8 oz' },
  { name: 'Long Island Iced Tea', emoji: '🍹', abv: 22, abvLevel: 'high', category: 'Cocktail', serving: '8 oz' },
  { name: 'Mojito', emoji: '🍹', abv: 14, abvLevel: 'med', category: 'Cocktail', serving: '8 oz' },
  { name: 'Cosmopolitan', emoji: '🍸', abv: 20, abvLevel: 'high', category: 'Cocktail', serving: '4 oz' },
  { name: 'Old Fashioned', emoji: '🥃', abv: 35, abvLevel: 'high', category: 'Cocktail', serving: '4 oz' },
  { name: 'Piña Colada', emoji: '🍹', abv: 10, abvLevel: 'med', category: 'Cocktail', serving: '8 oz' },
  { name: 'Hard Cider', emoji: '🍎', abv: 5, abvLevel: 'low', category: 'Beer', serving: '12 oz' },
];

function abvBadgeClass(level) {
  if (level === 'high') return 'badge-high';
  if (level === 'med') return 'badge-med';
  return 'badge-low';
}

export default function LogIntake() {
  const { alcoholLog, waterCount, addDrink, removeDrink, incrementWater, decrementWater, resetLog, totalDrinks } = useDrink();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = DRINKS_DB.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  function handleAdd() {
    if (!selected) return;
    addDrink(selected);
    setSelected(null);
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Log Intake</h1>
        <p>Track what you&apos;re drinking tonight 🎉</p>
      </div>

      {/* Search + Drink Selector */}
      <div className="card">
        <div className="log-section-title">Search a Drink</div>
        <div className="search-wrap">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search drinks (e.g. beer, vodka...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="drink-list">
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              No drinks found for &quot;{search}&quot;
            </div>
          )}
          {filtered.map((drink) => (
            <div
              key={drink.name}
              className={`drink-option${selected?.name === drink.name ? ' selected' : ''}`}
              onClick={() => setSelected(drink)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(drink)}
            >
              <div className="drink-option-info">
                <span className="drink-option-name">{drink.emoji} {drink.name}</span>
                <span className="drink-option-meta">{drink.category} · {drink.serving} · {drink.abv}% ABV</span>
              </div>
              <span className={`drink-abv-badge ${abvBadgeClass(drink.abvLevel)}`}>
                {drink.abvLevel === 'high' ? '🔴 High' : drink.abvLevel === 'med' ? '🟡 Med' : '🟢 Low'}
              </span>
            </div>
          ))}
        </div>

        <button
          className="btn btn-primary btn-full"
          style={{ marginTop: 14 }}
          disabled={!selected}
          onClick={handleAdd}
        >
          + Add {selected ? selected.name : 'Drink'}
        </button>
      </div>

      {/* Water Tracker */}
      <div className="card">
        <div className="log-section-title">💧 Water Intake</div>
        <div className="water-counter">
          <button className="water-counter-btn" onClick={decrementWater} aria-label="Decrease water">−</button>
          <div>
            <div className="water-counter-value">{waterCount}</div>
            <div className="water-counter-label">glasses</div>
          </div>
          <button className="water-counter-btn" onClick={incrementWater} aria-label="Increase water">+</button>
        </div>
      </div>

      {/* Current Log */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div className="log-section-title" style={{ marginBottom: 0 }}>Tonight&apos;s Log ({totalDrinks})</div>
          <button className="btn btn-outline btn-sm" onClick={resetLog}>
            🔄 Reset
          </button>
        </div>
        {alcoholLog.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🍹</div>
            No drinks logged yet. Stay safe!
          </div>
        ) : (
          <div className="log-entries">
            {alcoholLog.map((entry) => (
              <div key={entry.id} className="log-entry">
                <div className="log-entry-left">
                  <span className="log-entry-emoji">{entry.emoji}</span>
                  <div>
                    <div className="log-entry-name">{entry.name}</div>
                    <div className="log-entry-time">{entry.time}</div>
                  </div>
                </div>
                <button className="log-entry-remove" onClick={() => removeDrink(entry.id)} aria-label="Remove drink">✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
