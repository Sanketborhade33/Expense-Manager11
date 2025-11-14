

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddExpense = ({ addExpense }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: "",
    type: "",
    amount: "",
    note: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.date || !formData.type || !formData.amount) {
      alert("⚠️ Please fill in all required fields.");
      return;
    }

    const newExpense = {
      ...formData,
      id: Date.now(),
    };

    addExpense(newExpense);
    alert("✅ Expense Added Successfully!");
    setFormData({ date: "", type: "", amount: "", note: "" });

    setTimeout(() => navigate("/"), 200);
  };

  return (
    <div className="p-6 md:ml-56 min-h-screen bg-gray-100 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        ➕ Add Expense
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8 space-y-6 border border-gray-200"
      >
        {}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none transition"
            required
          />
        </div>

        {}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none transition"
            required
          >
            <option value="">Select Type</option>
            <option value="Food">🍔 Food</option>
            <option value="Travel">✈️ Travel</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Bills">💡 Bills</option>
            <option value="Other">🧾 Other</option>
          </select>
        </div>

        {}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Amount (₹)
          </label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none transition"
            placeholder="Enter amount"
            required
          />
        </div>

        {}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Notes
          </label>
          <textarea
            name="note"
            value={formData.note}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none transition"
            placeholder="Optional notes..."
            rows="3"
          />
        </div>

        {}
        <button
          type="submit"
          className="w-full bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition-all duration-200"
        >
          💾 Save Expense
        </button>
      </form>
    </div>
  );
};

export default AddExpense;
