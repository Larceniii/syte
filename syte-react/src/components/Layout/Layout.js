import React from 'react';
import Header from '../Header/Header';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      <main className="main-section">{children}</main>
    </div>
  );
};

export default Layout;