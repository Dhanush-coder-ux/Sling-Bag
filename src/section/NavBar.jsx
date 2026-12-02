import React, { useContext, useEffect, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { LoginContext } from "../context/LoginContext";
import Cookies from "js-cookie";
import { ShoppingBag, LogOut, LayoutDashboard, ChevronDown, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NavBar = () => {
  const { isLoggedIn, logout, login, loginLoading } = useContext(LoginContext);
  const { cartCount, setCartCount } = useContext(CartContext);
  const [isImageError, setImageError] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const userProfile = Cookies.get("user_profile");
  const userName = Cookies.get("user_name");
  const userRole = Cookies.get("role");

  useEffect(() => {
    if (isLoggedIn === false) {
      setCartCount(0);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Collection", path: "/collections" },
    { name: "Orders", path: "/orders" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-15">
          
          {/* 🎒 1. Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div className="flex items-baseline tracking-tight">
              <span className="text-base sm:text-lg font-black text-gray-950 tracking-tight">SLING</span>
              <span className="text-base sm:text-lg font-light text-gray-400 ml-0.5">BAG</span>
            </div>
          </Link>

          {/* 🧭 2. Center Pill Nav Items */}
          <nav className="hidden md:flex items-center bg-gray-100/70 p-1 rounded-full border border-gray-200/50">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-black text-white shadow-sm scale-[1.02]"
                      : "text-gray-600 hover:text-black hover:bg-white/60"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* ⚡ 3. Right Section: Cart & Profile */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Cart Icon Button */}
            <NavLink
              to="/cart"
              className="relative p-2 rounded-2xl hover:bg-gray-100 text-gray-700 hover:text-black transition-colors"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </NavLink>

            {/* Profile Dropdown / Sign in with Direct Loading Spinner */}
            <div className="relative" ref={dropdownRef}>
              {isLoggedIn ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full border border-gray-200/80 bg-white hover:border-gray-300 transition shadow-sm"
                  >
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
                      {userProfile && !isImageError ? (
                        <img
                          src={userProfile}
                          alt="profile"
                          className="w-full h-full object-cover"
                          onError={() => setImageError(true)}
                        />
                      ) : (
                        <span className="text-[10px] font-black text-gray-700">
                          {userName ? userName.slice(0, 2).toUpperCase() : "US"}
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Animated Dropdown Menu */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 p-1.5 z-50 origin-top-right overflow-hidden"
                      >
                        <div className="px-3.5 py-2.5 border-b border-gray-100">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                            Signed In As
                          </span>
                          <p className="text-xs font-bold text-gray-950 truncate mt-0.5">
                            {userName || "Customer"}
                          </p>
                        </div>

                        <div className="py-1">
                          {userRole === "admin" && (
                            <button
                              type="button"
                              onClick={() => {
                                window.open("http://localhost:5174/");
                                setDropdownOpen(false);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl transition text-left"
                            >
                              <LayoutDashboard className="w-3.5 h-3.5" />
                              <span>Admin Panel</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              logout();
                              setDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition text-left"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Sign out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /* 🚀 1-Click DAuth Navigation with Loading Indicator */
                <button
                  type="button"
                  onClick={login}
                  disabled={loginLoading}
                  className="bg-black hover:bg-gray-800 text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm hover:scale-105 transition active:scale-95 flex items-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
                >
                  {loginLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <span>Sign In</span>
                  )}
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;