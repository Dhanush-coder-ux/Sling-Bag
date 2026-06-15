import React from 'react';
import NavBar from '../section/NavBar';
import Footer from '../pages/Footer';
import { BottomAppBar } from '../section/BottomAppBar';
import { isMobile } from 'react-device-detect';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      
      {/* Main Content Wrapper */}
      <main className="flex-grow flex flex-col relative w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-grow w-full flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {location.pathname === '/' && <Footer />}
      
      {/* Mobile App Bar */}
      {isMobile && <BottomAppBar />}
    </div>
  );
};

export default Layout;
