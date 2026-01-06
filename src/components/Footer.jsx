import React from "react";
import {
  FaBookOpen,
  FaUsers,
  FaClipboardCheck,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaHeart,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-gray-300">

      {/* Content */}
      <div className="max-w-7xl mx-auto px-10 py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold flex items-center gap-2 text-white">
              <FaBookOpen className="text-blue-400" /> Shree Ramanand Library
            </h2>
            <p className="text-gray-400 leading-relaxed">
              A modern library management system to explore books,
              manage members, and track attendance seamlessly.
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Features</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 hover:text-white transition">
                <FaBookOpen className="text-blue-400" />
                Book Management
              </li>
              <li className="flex items-center gap-2 hover:text-white transition">
                <FaUsers className="text-green-400" />
                Member Management
              </li>
              <li className="flex items-center gap-2 hover:text-white transition">
                <FaClipboardCheck className="text-purple-400" />
                Attendance Tracking
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li className="hover:text-white hover:translate-x-1 transition cursor-pointer">
                Dashboard
              </li>
              <li className="hover:text-white hover:translate-x-1 transition cursor-pointer">
                Books
              </li>
              <li className="hover:text-white hover:translate-x-1 transition cursor-pointer">
                Students
              </li>
              <li className="hover:text-white hover:translate-x-1 transition cursor-pointer">
                Attendance
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Connect</h3>
            <div className="flex gap-5 text-2xl">
              <a
  href="https://github.com/ujjwalkumardas"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaGithub className="hover:text-white hover:scale-110 transition cursor-pointer" />
</a>

<a
  href="https://www.linkedin.com/in/ujjwal-kumar-01353b215/"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaLinkedin className="hover:text-blue-400 hover:scale-110 transition cursor-pointer" />
</a>

<a
  href="https://www.instagram.com/ujjwalkumar2581/"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaInstagram className="hover:text-pink-400 hover:scale-110 transition cursor-pointer" />
</a>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 my-10" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Digital Library. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-gray-400">
            Made with <FaHeart className="text-red-500 animate-pulse" /> by Ujjwal Kumar
          </p>
        </div>
      </div>
    </footer>
  );
}
