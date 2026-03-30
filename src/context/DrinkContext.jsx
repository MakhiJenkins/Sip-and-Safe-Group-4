import { createContext, useContext, useState, useCallback } from 'react';

const DrinkContext = createContext(null);

export function DrinkProvider({ children }) {
  const [alcoholLog, setAlcoholLog] = useState([]);
  const [waterCount, setWaterCount] = useState(0);
  const [warningDismissed, setWarningDismissed] = useState(false);

  const addDrink = useCallback((drink) => {
    setAlcoholLog((prev) => [
      ...prev,
      { ...drink, id: Date.now(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
    setWarningDismissed(false);
  }, []);

  const removeDrink = useCallback((id) => {
    setAlcoholLog((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const incrementWater = useCallback(() => setWaterCount((c) => c + 1), []);
  const decrementWater = useCallback(() => setWaterCount((c) => Math.max(0, c - 1)), []);

  const resetLog = useCallback(() => {
    setAlcoholLog([]);
    setWaterCount(0);
    setWarningDismissed(false);
  }, []);

  const dismissWarning = useCallback(() => setWarningDismissed(true), []);

  const highAlcoholCount = alcoholLog.filter((d) => d.abvLevel === 'high').length;
  const totalDrinks = alcoholLog.length;
  const showWarning = !warningDismissed && highAlcoholCount >= 5 && waterCount === 0;

  return (
    <DrinkContext.Provider
      value={{
        alcoholLog,
        waterCount,
        warningDismissed,
        addDrink,
        removeDrink,
        incrementWater,
        decrementWater,
        resetLog,
        dismissWarning,
        highAlcoholCount,
        totalDrinks,
        showWarning,
      }}
    >
      {children}
    </DrinkContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDrink() {
  const ctx = useContext(DrinkContext);
  if (!ctx) throw new Error('useDrink must be used within DrinkProvider');
  return ctx;
}
