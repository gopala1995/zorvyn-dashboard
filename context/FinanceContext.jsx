'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext(undefined);

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('financial_transactions');
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load transactions', e);
        setTransactions(INITIAL_TRANSACTIONS);
      }
    } else {
      setTransactions(INITIAL_TRANSACTIONS);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('financial_transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoaded]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id, transaction) => {
    setTransactions(
      transactions.map((t) => (t.id === id ? { ...transaction, id } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const getTransactionsByCategory = () => {
    const byCategory = {};
    transactions.forEach((t) => {
      if (t.type === 'expense') {
        byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
      }
    });
    return byCategory;
  };

  const getTotalBalance = () => {
    return transactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount;
    }, 0);
  };

  const getMonthlyComparison = () => {
    const months = {};
    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
      });
      const amount = t.type === 'income' ? t.amount : -t.amount;
      months[month] = (months[month] || 0) + amount;
    });

    return Object.entries(months)
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([month, amount]) => ({ month, amount }));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        getTransactionsByCategory,
        getTotalBalance,
        getMonthlyComparison,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
}

const INITIAL_TRANSACTIONS = [
  {
    id: '1',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    amount: 5000,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary',
  },
  {
    id: '2',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    amount: 1200,
    category: 'Housing',
    type: 'expense',
    description: 'Rent payment',
  },
  {
    id: '3',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    amount: 250,
    category: 'Groceries',
    type: 'expense',
    description: 'Weekly groceries',
  },
  {
    id: '4',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    amount: 150,
    category: 'Utilities',
    type: 'expense',
    description: 'Electric bill',
  },
  {
    id: '5',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    amount: 80,
    category: 'Entertainment',
    type: 'expense',
    description: 'Movie tickets',
  },
  {
    id: '6',
    date: new Date().toISOString().split('T')[0],
    amount: 300,
    category: 'Groceries',
    type: 'expense',
    description: 'Farmers market',
  },
];
