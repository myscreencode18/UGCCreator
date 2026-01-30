import { createContext, useContext, useState } from "react";

const ShortlistContext = createContext();

export function ShortlistProvider({ children }) {
  const [shortlist, setShortlist] = useState([]);

  const add = (item) => {
    if (!shortlist.find((i) => i.id === item.id)) {
      setShortlist((prev) => [...prev, item]);
    }
  };

  const remove = (id) => {
    setShortlist((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <ShortlistContext.Provider value={{ shortlist, add, remove }}>
      {children}
    </ShortlistContext.Provider>
  );
}

export const useShortlist = () => useContext(ShortlistContext);
