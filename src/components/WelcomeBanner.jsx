import React, { useEffect, useState } from "react";

const quotes = [
  "A library is the treasury of knowledge.",
  "Today a reader, tomorrow a leader.",
  "Knowledge grows when shared.",
  "Books are uniquely portable magic.",
];

export default function WelcomeBanner() {
  const [dark, setDark] = useState(true);
  const [time, setTime] = useState(new Date());
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const clock = setInterval(() => setTime(new Date()), 1000);
    const quoteTimer = setInterval(
      () => setQuoteIndex((prev) => (prev + 1) % quotes.length),
      5000
    );
    return () => {
      clearInterval(clock);
      clearInterval(quoteTimer);
    };
  }, []);

  return (
    <div
      className={`
        relative h-[70vh] rounded-3xl overflow-hidden shadow-2xl
        ${dark ? "text-white" : "text-gray-900"}
      `}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 animate-slowZoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
        }}
      />

      {/* Overlay */}
      <div
        className={`absolute inset-0 ${
          dark
            ? "bg-gradient-to-r from-black/80 via-black/60 to-black/30"
            : "bg-gradient-to-r from-white/90 via-white/70 to-white/40"
        }`}
      />

      {/* Floating Glow */}
      <div className="absolute -top-24 -left-24 h-72 w-72 bg-blue-500/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 h-72 w-72 bg-purple-500/30 rounded-full blur-3xl animate-float delay-1000" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-16 max-w-3xl animate-fadeInUp">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Welcome to <span className="text-blue-400"> shree Ramanand Library</span>
        </h1>

        <p className="mt-4 text-lg opacity-90">
          {time.toLocaleDateString()} • {time.toLocaleTimeString()}
        </p>

        <p className="mt-6 text-xl italic animate-fadeQuote">
          “{quotes[quoteIndex]}”
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="px-6 py-3 rounded-xl bg-blue-600 font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition">
            📚 Explore Books
          </button>

          <button className="px-6 py-3 rounded-xl border border-current hover:bg-white/10 hover:scale-105 transition">
            👥 View Members
          </button>

          <button
            onClick={() => setDark(!dark)}
            className="px-6 py-3 rounded-xl border border-current hover:scale-105 transition"
          >
            {dark ? "🌙 Dark" : "☀ Light"}
          </button>
        </div>
      </div>
    </div>
  );
}
