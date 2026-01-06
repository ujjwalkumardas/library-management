import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaClipboardCheck } from "react-icons/fa";

export default function Sidebar({ setShowAbout }) {
  const location = useLocation();

  const navItem = (path, label, icon) => {
    const active = location.pathname === path;

    return (
      <Link
        to={path}
        className={`
          group flex items-center gap-3
          px-4 py-2 rounded-xl
          transition-all duration-300 ease-out
          ${
            active
              ? "bg-blue-700 text-white shadow-lg"
              : "text-blue-100 hover:bg-blue-800 hover:text-white hover:translate-x-2"
          }
        `}
      >
        {/* Left Indicator */}
        <span
          className={`
            h-2 w-2 rounded-full
            transition-all duration-300
            ${active ? "bg-white" : "bg-transparent group-hover:bg-white"}
          `}
        />

        {icon && <span className="text-lg">{icon}</span>}

        <span className="font-medium">{label}</span>
      </Link>
    );
  };

  return (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white p-6 shadow-2xl animate-slideIn">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-8 tracking-wide">
        📚 Library
      </h1>

      {/* Nav */}
      <nav className="space-y-3">
        {navItem("/", "Dashboard")}
        {navItem("/books", "Books")}
        {navItem("/students", "Students")}
        {navItem("/attendance", "Attendance", <FaClipboardCheck />)}
      </nav>

      <div className="mt-10 text-sm text-blue-200">
        <div className="border-t border-blue-700 my-6"></div>

        {/* Extra Action */}
        <button
          onClick={() => setShowAbout(true)}
          className="
            w-full flex items-center justify-center gap-2
            px-4 py-2 rounded-xl
            bg-blue-600 text-white font-medium
            transition-all duration-300
            hover:bg-blue-700 hover:shadow-xl
            active:scale-95
          "
        >
          📄 Seat allotment
        </button>
      </div>
    </div>
  );
}
