
import React, { useState, useEffect } from "react";

const ExpenseDashboard = ({ expenses: initialExpenses }) => {
  const [expenses, setExpenses] = useState(initialExpenses || []);

  
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(storedExpenses);
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("🗑️ Are you sure you want to delete this expense?");
    if (confirmDelete) {
      const updatedExpenses = expenses.filter((exp) => exp.id !== id);
      setExpenses(updatedExpenses);
      localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
    }
  };

  return (
    <div className="p-6 md:ml-56 min-h-screen bg-gray-100 transition-all duration-300">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center md:text-left">
        📊 Expense Dashboard
      </h1>

      {expenses.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-gray-500 text-lg">No expenses added yet 💸</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="py-3 px-4 text-left text-sm sm:text-base">Date</th>
                <th className="py-3 px-4 text-left text-sm sm:text-base">Type</th>
                <th className="py-3 px-4 text-left text-sm sm:text-base">Amount (₹)</th>
                <th className="py-3 px-4 text-left text-sm sm:text-base">Notes</th>
                <th className="py-3 px-4 text-left text-sm sm:text-base">Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((exp) => (
                <tr
                  key={exp.id}
                  className="border-b hover:bg-gray-50 transition duration-200 text-sm sm:text-base"
                >
                  <td className="py-2 px-4">{exp.date}</td>
                  <td className="py-2 px-4 font-medium text-gray-700">{exp.type}</td>
                  <td className="py-2 px-4 text-green-600 font-semibold">
                    ₹{exp.amount}
                  </td>
                  <td className="py-2 px-4 text-gray-600">{exp.note || "-"}</td>
                  <td className="py-2 px-4">
                    <button
                      onClick={() => handleDelete(exp.id)}
                      className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-lg text-xs sm:text-sm transition duration-200"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ExpenseDashboard;
