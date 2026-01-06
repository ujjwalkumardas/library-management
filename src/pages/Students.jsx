import React, { useContext, useState } from "react";
import { LibraryContext } from "../context/LibraryContext";

export default function Students() {
  const { students, setStudents } = useContext(LibraryContext);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [editId, setEditId] = useState(null);

  /* ================= ADD / UPDATE ================= */
  const handleSave = () => {
    if (!name || !roll) {
      alert("Fill all fields");
      return;
    }

    // UPDATE
    if (editId) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editId ? { ...s, name, roll } : s
        )
      );
      setEditId(null);
    }
    // ADD
    else {
      setStudents((prev) => [
        ...prev,
        { id: Date.now(), name, roll },
      ]);
    }

    setName("");
    setRoll("");
  };

  /* ================= DELETE ================= */
  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  /* ================= EDIT ================= */
  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setRoll(student.roll);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Students</h2>

      {/* INPUT SECTION */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Student Name"
          className="border p-2 rounded w-1/3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll No"
          className="border p-2 rounded w-1/3"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
        />

        <button
          onClick={handleSave}
          className={` px-4 py-2 rounded-xl text-white font-medium
    transition-all duration-300
    shadow-md
    hover:shadow-xl hover:-translate-y-0.5
    active:scale-95
    ${editId ? "bg-indigo-600 hover:bg-indigo-700" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* STUDENT LIST */}
      {students.length === 0 ? (
        <p>No students added yet</p>
      ) : (
        <ul className="bg-white rounded shadow divide-y">
          {students.map((s) => (
            <li
              key={s.id}
              className="p-3 flex justify-between items-center"
            >
              <span>
                <b>{s.name}</b> (Roll: {s.roll})
              </span>

              <div className="flex gap-3">
                <button
                  onClick={() => editStudent(s)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(s.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
