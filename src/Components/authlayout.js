import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/Pikachu.png';
import cardsImage from '../images/try1.png';
import '../styles-auth.css';

// The full-page layout of login and register, without the shop's header and footer
function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <div className="auth-art">
        <img src={cardsImage} alt="" />
        <p>Evolve the way you collect</p>
      </div>
      <main className="auth-panel">
        <div className="auth-content">
          <Link to="/"><img src={logo} alt="James Pokemon Store, back to the shop" className="auth-logo" /></Link>
          <h1 className="auth-title">{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>
          {children}
          <Link to="/" className="auth-back">Back to the shop</Link>
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
