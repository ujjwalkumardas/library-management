import React, { createContext, useState } from "react";

export const LibraryContext = createContext();

export const LibraryProvider = ({ children }) => {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", isPresent: false },
    { id: 2, name: "Riya", isPresent: false },
    { id: 3, name: "Rahul", isPresent: false },
  ]);

  const [books, setBooks] = useState([]);

  /* ===== ATTENDANCE FUNCTIONS ===== */

  const markPresent = (id) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, isPresent: true }
          : student
      )
    );
  };

  const markAbsent = (id) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, isPresent: false }
          : student
      )
    );
  };

  return (
    <LibraryContext.Provider
      value={{
        students,
        setStudents,
        books,
        setBooks,
        markPresent,
        markAbsent,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};
