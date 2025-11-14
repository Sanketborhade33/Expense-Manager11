
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/add-expense", label: "Add Expense", icon: "➕" },
    { path: "/expense-details", label: "Expense Details", icon: "🧾" },
  ];

  return (
    <>
      {}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 bg-gray-900 text-yellow-400 text-2xl p-2 rounded-md md:hidden focus:outline-none hover:bg-gray-800"
      >
        ☰
      </button>

      {}
      <div
        className={`fixed top-0 left-0 h-full w-56 bg-gray-900 text-white flex flex-col shadow-xl transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out z-40`}
      >
        <div className="p-6 text-2xl font-bold text-yellow-400 border-b border-gray-700 flex justify-between items-center">
          💼 Expense Manager
          {}
          <button
            onClick={() => setOpen(false)}
            className="md:hidden text-gray-400 hover:text-yellow-400 text-xl"
          >
            ✖
          </button>
        </div>

        <nav className="flex flex-col space-y-3 px-4 mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)} 
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                location.pathname === item.path
                  ? "bg-yellow-400 text-gray-900 font-semibold"
                  : "hover:bg-gray-700"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
