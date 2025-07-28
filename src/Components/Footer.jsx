import React from 'react';
import { Link } from 'react-router';
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div className="space-y-4">
          <div className='text-2xl font-bold text-blue-900'>
            SCHOLAR's<span className='text-yellow-500'>HUB</span>
          </div>
          <p className="text-sm">
            Connecting students with global scholarship opportunities since 2023.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-pink-600 transition">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-sm hover:text-teal-400 transition">Home</Link>
            </li>
            <li>
              <Link to="/scholarships" className="text-sm hover:text-teal-400 transition">All Scholarships</Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-sm hover:text-teal-400 transition">Dashboard</Link>
            </li>
            <li>
              <Link to="/about" className="text-sm hover:text-teal-400 transition">About Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-start space-x-2">
              <Mail size={18} className="mt-0.5 flex-shrink-0" />
              <span className="text-sm">contact@scholarhub.edu</span>
            </li>
            <li className="flex items-start space-x-2">
              <Phone size={18} className="mt-0.5 flex-shrink-0" />
              <span className="text-sm">+1 (123) 456-7890</span>
            </li>
            <li className="flex items-start space-x-2">
              <MapPin size={18} className="mt-0.5 flex-shrink-0" />
              <span className="text-sm">123 Education St, Boston, USA</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Newsletter</h3>
          <p className="text-sm mb-3">Subscribe for scholarship updates</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 bg-gray-800 text-sm rounded-l focus:outline-none focus:ring-1 focus:ring-teal-400 w-full"
              required
            />
            <button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-r text-sm transition"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Copyright & Legal */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} ScholarHub. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/privacy" className="text-gray-400 hover:text-teal-400 text-sm transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-400 hover:text-teal-400 text-sm transition">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-gray-400 hover:text-teal-400 text-sm transition">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;