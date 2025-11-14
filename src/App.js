import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ExpenseDashboard from "./pages/ExpenseDashboard";
import AddExpense from "./pages/AddExpense";
import ExpenseDetails from "./pages/ExpenseDetails";

const App = () => {
  const [expenses, setExpenses] = useState([]);

  // ✅ Load once when app starts
  useEffect(() => {
    try {
      const stored = localStorage.getItem("expenses");
      if (stored) {
        setExpenses(JSON.parse(stored));
      }
    } catch (error) {
      console.error("❌ Error loading data:", error);
      localStorage.removeItem("expenses");
    }
  }, []);

  
  const addExpense = (newExpense) => {
    const updatedExpenses = [...expenses, newExpense];
    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses)); // Save instantly
  };

  return (
    <Router>
      <Sidebar />
      <Routes>
        <Route path="/" element={<ExpenseDashboard expenses={expenses} />} />
        <Route path="/add-expense" element={<AddExpense addExpense={addExpense} />} />
        <Route path="/expense-details" element={<ExpenseDetails expenses={expenses} />} />
      </Routes>
    </Router>
  );
};

export default App;
