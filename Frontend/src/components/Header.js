
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Student MS</h2>

      <p className="sidebar-label">MAIN MENU</p>

      <nav className="sidebar-nav">
        <NavLink to="/" end>
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/students">
          <span>♙</span> Students
        </NavLink>

        <NavLink to="/departments">
          <span>▤</span> Departments
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        Student Management System
      </div>
    </div>
  );
}

export default Header;
