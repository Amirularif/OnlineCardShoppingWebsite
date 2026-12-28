import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import profileIcon from '../icons/profile.png';
import { useAuth } from '../hooks/useAuth';
import '../styles-auth.css';

// "Ash Ketchum" -> "AK", "Misty" -> "M"
function getInitials(name) {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return letters.map((word) => Array.from(word)[0]).join('').toUpperCase();
}

// The profile icon: opens the login page, or a small menu when logged in
function ProfileMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    return (
      <Link to="/login">
        <img src={profileIcon} alt="Login" className="icon" />
      </Link>
    );
  }

  const handleLogout = async () => {
    setError('');
    try {
      await logout();
      setOpen(false);
    } catch (err) {
      setError('Could not log out. Please try again.');
    }
  };

  return (
    <span className="profile-menu">
      <button type="button" className="profile-button" aria-label={`Profile of ${user.name}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="profile-initials">{getInitials(user.name)}</span>
      </button>
      {open && (
        <div className="profile-dropdown">
          <p className="profile-name">{user.name}</p>
          <p className="profile-username">{user.username}</p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button type="button" className="auth-button" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </span>
  );
}

export default ProfileMenu;
