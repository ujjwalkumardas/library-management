import React, { useContext, useState } from "react";
import { LibraryContext } from "../context/LibraryContext";

export default function Books() {
  const { books, setBooks } = useContext(LibraryContext);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editId, setEditId] = useState(null);

  const [issueName, setIssueName] = useState("");
  const [dueDate, setDueDate] = useState("");

  /* ================= ADD / UPDATE ================= */
  const handleSave = () => {
    if (!title || !author) return alert("Fill all fields");

    if (editId) {
      setBooks((prev) =>
        prev.map((b) =>
          b.id === editId ? { ...b, title, author } : b
        )
      );
      setEditId(null);
    } else {
      setBooks((prev) => [
        ...prev,
        {
          id: Date.now(),
          title,
          author,
          issuedTo: null,
          issuedOn: null,
          dueDate: null,
        },
      ]);
    }

    setTitle("");
    setAuthor("");
  };

  /* ================= DELETE ================= */
  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  /* ================= EDIT ================= */
  const editBook = (book) => {
    setEditId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
  };

  /* ================= ISSUE ================= */
  const issueBook = (id) => {
    if (!issueName || !dueDate) {
      alert("Enter student name & due date");
      return;
    }

    setBooks((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              issuedTo: issueName,
              issuedOn: new Date().toISOString().slice(0, 10),
              dueDate,
            }
          : b
      )
    );

    setIssueName("");
    setDueDate("");
  };

  /* ================= RETURN ================= */
  const returnBook = (id) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              issuedTo: null,
              issuedOn: null,
              dueDate: null,
            }
          : b
      )
    );
  };

  /* ================= FINE CALC ================= */
  const calculateFine = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.floor(
      (today - due) / (1000 * 60 * 60 * 24)
    );
    return diff > 0 ? diff * 10 : 0; // ₹10 per day
  };

  const issuedBooks = books.filter((b) => b.issuedTo);

  return (
    <div className="space-y-8">

      {/* ===== ADD / UPDATE BOOK ===== */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Books</h2>

        <div className="flex gap-2 mb-4">
          <input
            placeholder="Book Title"
            className="border p-2 rounded w-1/3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            placeholder="Author"
            className="border p-2 rounded w-1/3"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <button
            onClick={handleSave}
            className={`px-4 text-white rounded ${
              editId ? "bg-blue-600" : "bg-green-600"
            }`}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* BOOK LIST */}
        <ul className="bg-white rounded shadow divide-y">
          {books.map((b) => (
            <li key={b.id} className="p-3 flex justify-between">
              <span>
                <b>{b.title}</b> — {b.author}
              </span>

              <div className="flex gap-3">
                <button
                  onClick={() => editBook(b)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteBook(b.id)}
                  className="text-red-600"
                >
                  Delete
                </button>

                {!b.issuedTo ? (
                  <>
                    <input
                      placeholder="Student"
                      className="border p-1"
                      onChange={(e) => setIssueName(e.target.value)}
                    />
                    <input
                      type="date"
                      className="border p-1"
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                    <button
                      onClick={() => issueBook(b.id)}
                      className="bg-purple-600 text-white px-2 rounded"
                    >
                      Issue
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => returnBook(b.id)}
                    className="bg-green-600 text-white px-2 rounded"
                  >
                    Return
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* ===== ISSUED BOOK SECTION ===== */}
      <div className="bg-white rounded shadow p-4">
        <h3 className="text-xl font-bold mb-3">Issued Books</h3>

        {issuedBooks.length === 0 ? (
          <p>No books issued</p>
        ) : (
          <ul className="divide-y">
            {issuedBooks.map((b) => (
              <li key={b.id} className="py-3">
                <b>{b.title}</b> → {b.issuedTo} <br />
                Due: {b.dueDate} <br />
                Fine: ₹{calculateFine(b.dueDate)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
