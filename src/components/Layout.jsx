import React from 'react';
import NavBar from '../section/NavBar';
import Footer from '../pages/Footer';
import { BottomAppBar } from '../section/BottomAppBar';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();

  // Hide the bottom navigation bar on cart and checkout flows
  const hideBottomNav = ['/cart', '/place-order', '/place-order-next'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <NavBar />
      
      {/* Main Content Wrapper */}
      <main className="flex-grow flex flex-col relative w-full">
        {children}
      </main>

      {location.pathname === '/' && <Footer />}
      
      {/* Show bottom nav everywhere EXCEPT Cart & Checkout */}
      {!hideBottomNav && <BottomAppBar />}
    </div>
  );
};

export default Layout;
