

import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";


ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseDetails = ({ expenses: initialExpenses }) => {
  const [expenses, setExpenses] = useState(initialExpenses || []);

  
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(storedExpenses);
  }, []);

 
  const total = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  
  const grouped = expenses.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + Number(curr.amount);
    return acc;
  }, {});

 
  const chartData = {
    labels: Object.keys(grouped),
    datasets: [
      {
        label: "Expenses by Category",
        data: Object.values(grouped),
        backgroundColor: [
          "#facc15", 
          "#60a5fa", 
          "#34d399", 
          "#f87171", 
          "#a78bfa", 
        ],
        borderWidth: 1,
        hoverOffset: 10,
      },
    ],
  };

  return (
    <div className="p-6 md:ml-56 min-h-screen bg-gray-100 transition-all duration-300">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">
        🧾 Expense Summary
      </h1>

      {expenses.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 text-lg">No expenses available 💸</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {}
          <div className="bg-white shadow-lg rounded-xl p-6 space-y-4 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
              💰 Overview
            </h2>
            <p className="text-lg text-gray-700">
              <strong>Total Spent:</strong>{" "}
              <span className="text-green-600 font-bold text-xl">₹{total}</span>
            </p>

            <h3 className="text-lg font-semibold mt-4 mb-2">📂 Category Breakdown:</h3>
            <ul className="list-disc ml-6 text-gray-700 space-y-1">
              {Object.entries(grouped).map(([type, amt]) => (
                <li key={type} className="text-base">
                  <span className="font-medium">{type}</span>:{" "}
                  <span className="font-semibold text-green-700">₹{amt}</span>
                </li>
              ))}
            </ul>
          </div>

          {}
          <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2 mb-4">
              📊 Spending Distribution
            </h2>
            <div className="w-full h-80 flex justify-center items-center">
              <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseDetails;
