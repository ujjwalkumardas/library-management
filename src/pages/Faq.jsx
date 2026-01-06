import React, { useState } from "react";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-14">
      <div className="max-w-4xl mx-auto">

        {/* Page Title */}
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          ❓ Frequently Asked Questions
        </h1>
        <p className="text-center text-gray-500 mt-2">
          Find answers to common library questions
        </p>

        {/* FAQ List */}
        <div className="mt-12 space-y-4">
          <FaqItem
            question="How can I issue a book from the library?"
            answer="You can issue a book by selecting it from the Books section and assigning it to your name. Only available books can be issued."
          />

          <FaqItem
            question="How many books can a student issue at a time?"
            answer="A student can issue up to two books at a time to ensure fair access for all library members."
          />

          <FaqItem
            question="How is attendance marked in the library?"
            answer="Attendance is marked by the librarian through the Attendance section and is reflected live on the dashboard."
          />

          <FaqItem
            question="What should I do if I forget to return a book?"
            answer="Please contact the librarian as soon as possible to avoid late return penalties."
          />

          <FaqItem
            question="Who can access the admin dashboard?"
            answer="Only authorized administrators have access to the admin dashboard to manage books, students, and attendance."
          />
        </div>
      </div>
    </div>
  );
}

/* ================= FAQ ITEM ================= */
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="
        bg-white border border-gray-200
        rounded-xl p-5
        transition-all duration-300
        hover:shadow-md
      "
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left"
      >
        <span className="font-medium text-gray-800">
          {question}
        </span>

        <span
          className={`
            text-xl font-bold
            transition-transform duration-300
            ${open ? "rotate-45" : "rotate-0"}
          `}
        >
          +
        </span>
      </button>

      {open && (
        <p className="mt-3 text-gray-600 animate-fadeIn">
          {answer}
        </p>
      )}
    </div>
  );
}
