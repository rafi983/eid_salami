'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

type Transaction = {
  id: number;
  type: 'receive' | 'send';
  from?: string;
  to?: string;
  amount: number;
  date: string;
  message: string;
};

type TransactionContextType = {
  transactions: Transaction[];
  balance: number;
  addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
};

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 1, type: 'receive', from: 'Uncle Rafiq', amount: 500, date: '2 mins ago', message: 'Eid Mubarak! Buy something nice.' },
  { id: 2, type: 'receive', from: 'Auntie Fatema', amount: 1000, date: '1 hr ago', message: 'For my favorite nephew.' },
  { id: 3, type: 'send', to: 'Little Zaid', amount: 100, date: 'Yesterday', message: 'Don\'t spend it all on candy!' },
];

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [balance, setBalance] = useState(2540); // Initial mock balance

  const addTransaction = (tx: Omit<Transaction, 'id' | 'date'>) => {
    const newTx: Transaction = {
      ...tx,
      id: Date.now(),
      date: 'Just now',
    };
    
    setTransactions((prev) => [newTx, ...prev]);
    
    if (tx.type === 'send') {
      setBalance((prev) => prev - tx.amount);
    } else {
      setBalance((prev) => prev + tx.amount);
    }
  };

  return (
    <TransactionContext.Provider value={{ transactions, balance, addTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}
