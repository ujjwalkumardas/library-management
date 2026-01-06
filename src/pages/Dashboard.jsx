import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

import {
  FaBook,
  FaUserGraduate,
  FaUserEdit,
  FaExchangeAlt,
  FaUsers,
} from "react-icons/fa";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const { books, students } = useContext(LibraryContext);

  const issuedBooks = books.filter((b) => b.issuedTo).length;
  const authorsCount = new Set(books.map((b) => b.author)).size;

  const presentMembers = students.filter((s) => s.isPresent);
  const absentMembers = students.filter((s) => !s.isPresent);

  /* ===== CHART DATA ===== */
  const pieData = [
    { name: "Issued", value: issuedBooks },
    { name: "Available", value: books.length - issuedBooks },
  ];

  const barData = [
    { name: "Books", value: books.length },
    { name: "Issued", value: issuedBooks },
    { name: "Students", value: students.length },
    { name: "Authors", value: authorsCount },
  ];

  const attendanceData = [
    { name: "Present", value: presentMembers.length },
    { name: "Absent", value: absentMembers.length },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">

      {/* ===== STAT CARDS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={<FaBook />} label="Total Books" value={books.length} color="text-blue-600" />
        <StatCard icon={<FaExchangeAlt />} label="Issued Books" value={issuedBooks} color="text-red-600" />
        <StatCard icon={<FaUserGraduate />} label="Students" value={students.length} color="text-green-600" />
        <StatCard icon={<FaUserEdit />} label="Authors" value={authorsCount} color="text-purple-600" />
      </div>

      {/* ===== CHARTS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow transition-all duration-300 hover:shadow-xl hover:scale-[1.01]">
          <h2 className="font-bold mb-4">Book Availability</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={100} label>
                <Cell fill="#ef4444" />
                <Cell fill="#22c55e" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow transition-all duration-300 hover:shadow-xl hover:scale-[1.01]">
          <h2 className="font-bold mb-4">Library Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===== ATTENDANCE CHART ===== */}
      <div className="bg-white p-6 rounded-xl shadow transition-all duration-300 hover:shadow-xl">
        <h2 className="font-bold mb-4 flex items-center gap-2">
          <FaUsers /> Daily Attendance
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={attendanceData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ===== ISSUED BOOK LIST ===== */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold mb-4 flex items-center gap-2">
          <FaExchangeAlt /> Issued Books
        </h2>

        {issuedBooks === 0 ? (
          <p className="text-gray-500">No books issued</p>
        ) : (
          <ul className="divide-y">
            {books
              .filter((b) => b.issuedTo)
              .map((b) => (
                <li key={b.id} className="py-3 flex justify-between">
                  <span><b>{b.title}</b></span>
                  <span className="text-blue-600">{b.issuedTo}</span>
                </li>
              ))}
          </ul>
        )}
      </div>

      {/* ===== MEMBERS PRESENT ===== */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold mb-4 flex items-center gap-2">
          <FaUserGraduate /> Members Present Today
        </h2>

        {presentMembers.length === 0 ? (
          <p className="text-gray-500">No members present</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {presentMembers.map((student) => (
              <li
                key={student.id}
                className="
                  border rounded-lg p-4
                  flex justify-between items-center
                  transition-all duration-300
                  hover:bg-green-50 hover:shadow-md
                "
              >
                <span className="font-medium">{student.name}</span>
                <span className="text-green-600 text-sm font-semibold">
                  ● Present
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ===== ABSENT MEMBERS ===== */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold mb-4 flex items-center gap-2">
          <FaUserGraduate /> Absent Members
        </h2>

        {absentMembers.length === 0 ? (
          <p className="text-gray-500">All members are present 🎉</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {absentMembers.map((student) => (
              <li
                key={student.id}
                className="
                  border rounded-lg p-4
                  flex justify-between items-center
                  transition-all duration-300
                  hover:bg-red-50 hover:shadow-md
                "
              >
                <span className="font-medium">{student.name}</span>
                <span className="text-red-600 text-sm font-semibold">
                  ● Absent
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}

/* ===== STAT CARD COMPONENT ===== */
function StatCard({ icon, label, value, color }) {
  return (
    <div
      className="
        bg-white p-6 rounded-xl shadow
        flex items-center gap-4
        transition-all duration-300
        hover:shadow-xl hover:-translate-y-1
        cursor-pointer
      "
    >
      <div className={`text-3xl ${color} transition-transform duration-300 hover:scale-110`}>
        {icon}
      </div>

      <div>
        <p className="text-gray-500">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
