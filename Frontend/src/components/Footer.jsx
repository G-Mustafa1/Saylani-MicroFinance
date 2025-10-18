import React from "react";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white mt-10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Saylani Microfinance</h2>
          <p className="text-sm text-blue-100 leading-relaxed">
            Empowering communities through interest-free loans and financial
            assistance. Our mission is to support small businesses and
            individuals with dignity and hope.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 border-b border-white/40 inline-block pb-1">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-yellow-300 transition duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-300 transition duration-200">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-300 transition duration-200">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/calculator" className="hover:text-yellow-300 transition duration-200">
                Calculator
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 border-b border-white/40 inline-block pb-1">
            Contact Us
          </h3>
          <ul className="space-y-2 text-blue-100">
            <li className="flex items-center gap-2">
              <MapPin size={18} /> Karachi, Pakistan
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} /> +92 300 1234567
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} /> info@saylanimicrofinance.org
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 border-b border-white/40 inline-block pb-1">
            Follow Us
          </h3>
          <div className="flex gap-4 mt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              className="hover:text-yellow-300 transition-transform transform hover:scale-110"
            >
              <Facebook size={22} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-yellow-300 transition-transform transform hover:scale-110"
            >
              <Twitter size={22} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-yellow-300 transition-transform transform hover:scale-110"
            >
              <Instagram size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-blue-800 text-center py-3 text-sm text-blue-100 border-t border-white/20">
        © {new Date().getFullYear()} Saylani Microfinance. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
