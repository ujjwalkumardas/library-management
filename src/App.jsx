import React, { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Attendance from "./pages/Attendance";

import { AuthContext } from "./context/AuthContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Students from "./pages/Students";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";


export default function App() {
  const { user } = useContext(AuthContext);

  if (!user) return <Login />;

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition">
        <Sidebar />
        <div className="flex-1">
          <Navbar />
          <div className="p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/books" element={<Books />} />
              <Route path="/students" element={<Students />} />
            
            <Route path="/attendance" element={<Attendance />} />

            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
