import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { dark, setDark } = useContext(ThemeContext);
 
const { user, logout } = useContext(AuthContext);
  return (
    <div className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow">
      <h1 className="font-bold text-lg dark:text-white">
        Library Dashboard
      </h1>



 <div className="flex items-center gap-4">



        {/* USER NAME */}
        {user && (
          <span className="text-gray-700 font-medium">
            Welcome, <b>{user.name}</b>
          </span>
        )}
        </div>



      <div className="flex gap-4">
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 dark:text-white"
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>

        <button
          onClick={logout}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
