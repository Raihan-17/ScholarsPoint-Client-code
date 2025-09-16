

import React, { useContext, useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router';
import logo from '/scholar.png';
import { AuthContext } from '../provider/AuthProvider';
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [showName, setShowName] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        alert("You Logged Out successfully");
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#1a202c' : 'white';
  }, [darkMode]);

  const links = [
    { to: '/', text: 'Home' },
    { to: '/scholarships', text: 'All Scholarships' },
    { to: '/dashboard', text: 'Dashboard' }
  ];

  return (


    <div className='sticky top-0 z-50 backdrop-blur-md bg-white/30 border-b border-white/30 shadow-md'>

      <div className="navbar w-11/12 mx-auto py-3 flex justify-between items-center">
        {/* Logo and Hamburger */}
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden text-blue-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          
          <div className="flex items-center gap-1">
            <img className='w-10 h-10 rounded' src={logo} alt="logo" />
            <div className='text-2xl font-bold text-blue-900'>
              SCHOLAR's<span className='text-yellow-500'>HUB</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex gap-1">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-blue-800 text-base font-medium ${isActive ? 'text-yellow-500 bg-blue-100' : 'hover:bg-blue-100'}`
                }
              >
                {link.text}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-blue-100 text-xl text-blue-800"
              title="Toggle theme"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>

            {user ? (
              <>
                <div
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setShowName(true)}
                  onMouseLeave={() => setShowName(false)}
                >
                  <img
                    src={user.photoURL || 'https://i.ibb.co/s3H1Ff8/default-avatar.png'}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-blue-900"
                  />
                  {showName && (
                    <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white shadow-xl px-2 py-1 rounded text-md text-blue-700 z-10">
                      {user.displayName || 'Anonymous'}
                    </div>
                  )}
                </div>
                <button
                  onClick={handleLogOut}
                  className="px-6 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/auth/login" 
                className="px-6 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 transition-all"
              >
                Login / Signup
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Login/Logout - Shown only when mobile menu is closed */}
        {!mobileMenuOpen && (
          <div className="lg:hidden">
            {user ? (
              <div className="flex items-center gap-2">
                <img
                  src={user.photoURL || 'https://i.ibb.co/s3H1Ff8/default-avatar.png'}
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-blue-900"
                />
                <button
                  onClick={handleLogOut}
                  className="px-4 py-1 text-sm rounded-lg text-white bg-gradient-to-r from-blue-600 to-blue-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link 
                to="/auth/login" 
                className="px-4 py-1 text-sm rounded-lg text-white bg-gradient-to-r from-blue-600 to-blue-800"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white py-4 px-6 shadow-lg">
          <div className="flex flex-col gap-3">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg ${isActive ? 'bg-blue-100 text-blue-800 font-medium' : 'text-gray-700'}`
                }
              >
                {link.text}
              </NavLink>
            ))}
            
            <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-200">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-blue-100 text-lg text-blue-800"
              >
                {darkMode ? <FaSun /> : <FaMoon />}
                <span className="ml-2">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;