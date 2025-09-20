import React from 'react';
import { CheckSquare } from 'lucide-react';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <CheckSquare className="logo-icon" />
            <h1 className="logo-text">Crudify</h1>
          </div>
          <nav className="nav">
            <span className="nav-item">CRUD App</span>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;