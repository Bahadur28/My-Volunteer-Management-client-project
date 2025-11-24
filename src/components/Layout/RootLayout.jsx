import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const RootLayout = () => {
  const location = useLocation();
  const is404Page = location.pathname === '/*';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {!is404Page && <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!is404Page && <Footer />}
    </div>
  );
};

export default RootLayout;