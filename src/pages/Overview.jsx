import { useDrink } from '../context/DrinkContext';

const LIMIT = 5;

export default function Overview() {
  const { alcoholLog, waterCount, totalDrinks, highAlcoholCount } = useDrink();

  const pct = Math.min((totalDrinks / LIMIT) * 100, 100);
  const barColor =
    totalDrinks >= LIMIT ? 'var(--danger)' :
    totalDrinks >= 3 ? 'var(--yellow)' :
    'var(--success)';

  const statusMsg =
    totalDrinks === 0 ? "You haven't logged any drinks yet. Have fun & stay safe! 🎉" :
    totalDrinks < 3 ? "You're doing great! Keep hydrating. 💧" :
    totalDrinks < LIMIT ? "Getting there — remember to drink water! 🚰" :
    "⚠️ You've hit your limit. Please hydrate and take care of yourself.";

  const categories = alcoholLog.reduce((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Overview</h1>
        <p>Here&apos;s how your night is going 🌙</p>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className={`stat-value ${totalDrinks >= LIMIT ? 'stat-danger' : 'stat-purple'}`}>
            {totalDrinks}
          </div>
          <div className="stat-label">Total Drinks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value stat-blue">{waterCount}</div>
          <div className="stat-label">Water Glasses</div>
        </div>
        <div className="stat-card">
          <div className={`stat-value ${highAlcoholCount >= 3 ? 'stat-danger' : 'stat-yellow'}`}>
            {highAlcoholCount}
          </div>
          <div className="stat-label">High ABV Drinks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value stat-purple">
            {totalDrinks > 0 ? Math.round((waterCount / totalDrinks) * 10) / 10 : 0}
          </div>
          <div className="stat-label">Water/Drink Ratio</div>
        </div>
      </div>

      {/* Drink Limit Bar */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontWeight: 700, fontSize: 15 }}>Drink Limit</span>
          <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            {totalDrinks} / {LIMIT} drinks
          </span>
        </div>
        <div className="progress-bar-wrap">
          <div
            className="progress-bar-fill"
            style={{ width: `${pct}%`, background: barColor }}
          />
        </div>
        <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          {statusMsg}
        </p>
      </div>

      {/* Category Breakdown */}
      {totalDrinks > 0 && (
        <div className="card">
          <div className="log-section-title">Drink Breakdown</div>
          {Object.entries(categories).map(([cat, count]) => (
            <div key={cat} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>{cat}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 100, height: 8, background: '#ede9fe', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${(count / totalDrinks) * 100}%`, height: '100%', background: 'var(--purple)', borderRadius: 99 }} />
                </div>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', minWidth: 24 }}>{count}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hydration Tips */}
      <div className="card">
        <div className="log-section-title">💡 Hydration Tips</div>
        <div className="tip-item">
          <span className="tip-emoji">💧</span>
          <span className="tip-text">Drink one glass of water for every alcoholic drink to pace yourself.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">🍕</span>
          <span className="tip-text">Eating food before and during drinking slows alcohol absorption.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">⏱️</span>
          <span className="tip-text">Your body processes roughly one standard drink per hour.</span>
        </div>
        <div className="tip-item">
          <span className="tip-emoji">🚗</span>
          <span className="tip-text">Never drive after drinking — always have a designated driver or use a ride service.</span>
        </div>
      </div>
    </div>
  );
}
