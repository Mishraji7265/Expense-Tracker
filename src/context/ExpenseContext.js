import React, { createContext, useState, useEffect, useCallback } from 'react';
// import { collection, addDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
// import { db } from '../services/firebaseConfig';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock initial data to populate the UI (since Firebase is unconfigured)
  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    // Real implementation would fetch from DB here:
    // ...
    
    // Starting with empty expenses as requested
    setTimeout(() => {
      setExpenses([]);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const addExpense = useCallback(async (expenseData) => {
    // Real implementation:
    // const docRef = await addDoc(collection(db, "expenses"), expenseData);
    // setExpenses(prev => [{ id: docRef.id, ...expenseData }, ...prev]);
    
    // Mock Implementation
    const newExpense = {
      id: Math.random().toString(),
      ...expenseData,
      date: new Date().toISOString()
    };
    setExpenses(prev => [newExpense, ...prev]);
  }, []);

  const deleteExpense = useCallback((id) => {
    // Real Implementation: deleteDoc()
    setExpenses(prev => prev.filter(e => e.id !== id));
  }, []);

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <ExpenseContext.Provider value={{ expenses, loading, addExpense, deleteExpense, totalExpenses, fetchExpenses }}>
      {children}
    </ExpenseContext.Provider>
  );
};
