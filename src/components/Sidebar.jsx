import React from 'react';
import { Outlet } from 'react-router';


import styles from './Sidebar.module.css';

const Sidebar = ({ children }) => {
  return (
    <div className={styles.sidebar}>
      {children}
      <footer className={styles.footer}>
        <p className={styles.copyright}>&copy; Copyright {new Date().getFullYear()} WorldWies INS.</p>
      </footer>
    </div>
  );
};

export default Sidebar;
