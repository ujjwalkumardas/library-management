import React, { useState } from "react";

export default function Query() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      {/* 📩 Query Card */}
      <div className="bg-white/95 backdrop-blur-sm p-10 rounded-3xl shadow-xl w-full max-w-lg animate-scaleIn">

        <h2 className="text-3xl font-extrabold text-center text-gray-800">
          📩 Ask the Library
        </h2>

        <p className="text-center text-gray-500 mt-2">
          We’re here to help you
        </p>

        {!sent ? (
          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input
              className="
                w-full p-3 rounded-xl border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-blue-500
                transition-all duration-200
              "
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              className="
                w-full p-3 rounded-xl border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-blue-500
                transition-all duration-200
              "
              placeholder="Email Address"
              required
            />

            <textarea
              rows="4"
              className="
                w-full p-3 rounded-xl border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-blue-500
                transition-all duration-200 resize-none
              "
              placeholder="Write your query here..."
              required
            />

            <button
              type="submit"
              className="
                w-full py-3 rounded-xl
                bg-gradient-to-r from-blue-600 to-purple-600
                text-white font-semibold
                shadow-md
                hover:from-blue-700 hover:to-purple-700
                active:scale-95
                transition-all duration-200
              "
            >
              Send Query
            </button>
          </form>
        ) : (
          <div className="mt-10 text-center animate-fadeIn">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-gray-800">
              Query Sent Successfully!
            </h3>
            <p className="text-gray-500 mt-2">
              Our librarian will get back to you soon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
