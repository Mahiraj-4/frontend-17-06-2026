import { createContext, useState } from 'react';

export const BudgetContext = createContext();

export function BudgetProvider({ children }) {
  const [budget, setBudget] = useState(15000);

  return (
    <BudgetContext.Provider value={{ budget, setBudget }}>
      {children}
    </BudgetContext.Provider>
  );
}