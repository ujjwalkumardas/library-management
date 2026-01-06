import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import WelcomeBanner from "../components/WelcomeBanner";
import Footer  from "../components/Footer";
import Query from "../pages/Query";
import FAQ from "../pages/Faq";
import Location from "./Location";


export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
     <div className="space-y-1">
 <WelcomeBanner />
    {/* <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 animate-scaleIn">
        <h2 className="text-2xl font-bold mb-6 text-center">Library Login</h2>

        <input
          className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full mb-4 p-3 border rounded-lg"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={() => login(email, password)}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all"
        >
          Login
        </button>
      </div>
    </div> */}



    <div className=" relative h-screen flex items-center justify-center overflow-hidden">

  {/* 🌄 Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center scale-110 animate-slowZoom"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1457694587812-e8bf29a43845')",
    }}
  />

  {/* 🌑 Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br  via-purple-900/70 to-black/70" />

  {/* ✨ Floating Glows */}
  <div className="absolute -top-32 -left-32 w-96 h-96  rounded-full blur-3xl animate-float" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl animate-float delay-1000" />

  {/* 🔐 Login Card */}
  <div className="relative z-10 bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-96 animate-scaleIn">

    <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
      📚 Library Login
    </h2>

    {/* Email */}
    <input
      className="
        w-full mb-4 p-3 rounded-xl border
        focus:outline-none focus:ring-2 focus:ring-blue-500
        transition-all duration-300
        hover:shadow-md
      "
      placeholder="Email"
      onChange={(e) => setEmail(e.target.value)}
    />

    {/* Password */}
    <input
      type="password"
      className="
        w-full mb-6 p-3 rounded-xl border
        focus:outline-none focus:ring-2 focus:ring-purple-500
        transition-all duration-300
        hover:shadow-md
      "
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    {/* Login Button */}
    <button
      onClick={() => login(email, password)}
      className="
        w-full py-3 rounded-xl
        bg-gradient-to-r from-blue-600 to-purple-600
        text-white font-semibold
        shadow-lg
        hover:from-blue-700 hover:to-purple-700
        hover:scale-[1.02]
        active:scale-95
        transition-all duration-300
      "
    >
      Login
    </button>

    {/* Footer text */}
    <p className="mt-6 text-sm text-center text-gray-500 animate-fadeIn">
      Welcome back to your digital library ✨
    </p>
  </div>
</div>

<Query />
<FAQ />
<Location />
    <Footer />
    </div>
  );
}
