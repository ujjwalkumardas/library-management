import React, { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function Attendance() {
  const { students, markPresent, markAbsent } =
    useContext(LibraryContext);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Attendance Management</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        {students.length === 0 ? (
          <p className="text-gray-500">No students available</p>
        ) : (
          <ul className="divide-y">
            {students.map(student => (
              <li
                key={student.id}
                className="
                  py-4 flex justify-between items-center
                  hover:bg-gray-50 transition
                "
              >
                <span className="font-medium">{student.name}</span>

                <div className="flex items-center gap-4">
                  <span
                    className={`text-sm font-semibold ${
                      student.isPresent
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {student.isPresent ? "Present" : "Absent"}
                  </span>

                  <button
                    onClick={() => markPresent(student.id)}
                    className="text-green-600 hover:text-green-800"
                  >
                    <FaCheckCircle size={20} />
                  </button>

                  <button
                    onClick={() => markAbsent(student.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTimesCircle size={20} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
