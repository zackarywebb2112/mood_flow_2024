import React, { createContext, useContext, useState } from 'react';

interface JournalEntry {
  id: number;
  title: string;
  content: string;
  timestamp: string;
}

interface JournalContextType {
  journals: JournalEntry[];
  setJournals: (journals: JournalEntry[]) => void;
  refreshHome: () => void;
}

const JournalContext = createContext<JournalContextType | undefined>(undefined);

export const JournalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [journals, setJournals] = useState<JournalEntry[]>([]);

  // Function to notify subscribers
  const refreshHome = () => {
    setJournals((prev) => [...prev]); // Triggers re-renders
  };

  return (
    <JournalContext.Provider value={{ journals, setJournals, refreshHome }}>
      {children}
    </JournalContext.Provider>
  );
};

export const useJournal = () => {
  const context = useContext(JournalContext);
  if (!context) {
    throw new Error('useJournal must be used within a JournalProvider');
  }
  return context;
};
