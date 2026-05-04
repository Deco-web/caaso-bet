import { createContext, useContext, useState, useCallback } from 'react';

const BetSlipContext = createContext(null);

export function BetSlipProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const toggleOdd = useCallback((sport, match, selection, odd) => {
    setItems(prev => {
      const exists = prev.find(i => i.match === match && i.selection === selection);
      if (exists) {
        return prev.filter(i => !(i.match === match && i.selection === selection));
      }
      // Replace any existing selection for same match
      const filtered = prev.filter(i => i.match !== match);
      showToast(`${selection} adicionado ao bilhete!`);
      return [...filtered, { sport, match, selection, odd }];
    });
  }, [showToast]);

  const removeItem = useCallback((match) => {
    setItems(prev => prev.filter(i => i.match !== match));
  }, []);

  const clearSlip = useCallback(() => setItems([]), []);

  const totalOdds = items.reduce((acc, i) => acc * i.odd, 1);

  const isSelected = useCallback((match, selection) =>
    items.some(i => i.match === match && i.selection === selection),
  [items]);

  return (
    <BetSlipContext.Provider value={{
      items, isOpen, toast, totalOdds,
      toggleOdd, removeItem, clearSlip,
      openSlip: () => setIsOpen(true),
      closeSlip: () => setIsOpen(false),
      isSelected,
    }}>
      {children}
    </BetSlipContext.Provider>
  );
}

export const useBetSlip = () => useContext(BetSlipContext);
