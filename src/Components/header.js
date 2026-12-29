import React, { useEffect, useState } from 'react';
import logo from '../images/Pikachu.png';
import cartIcon from '../icons/cart.png'
import ProfileMenu from './profilemenu';
import { useCart } from '../hooks/useCart';
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import '../styles-header.css'

// The pages that show a list of cards, so they can be searched
const SEARCH_PAGES = ['/', '/gradedcard', '/booster'];

function Header() {
  const { count: totalItemsInCart } = useCart();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(currentSearch);
  const [menuOpen, setMenuOpen] = useState(false); // only used on phones

  useEffect(() => setSearchTerm(currentSearch), [currentSearch]);

  // Search this page, or the singles if this page has no list of cards
  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    const page = SEARCH_PAGES.includes(pathname) ? pathname : '/';
    navigate(term ? `${page}?search=${encodeURIComponent(term)}` : page);
  };

  const scrollToContacts = () => {
    const contactsElement = document.getElementById('contacts');
    if (contactsElement) {
      const startPos = window.pageYOffset;
      const duration = 500; // Scroll duration in milliseconds
      const startTime = performance.now();
  
      const animateScroll = (currentTime) => {
        // Measured here, because closing the phone menu moves the page up
        const distance = contactsElement.offsetTop - startPos;
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1); // Ensure progress is between 0 and 1
        window.scrollTo(0, startPos + distance * progress);
  
        if (progress < 1) {
          requestAnimationFrame(animateScroll);
        }
      };
  
      requestAnimationFrame(animateScroll);
    }
  };

  return (
    <div className="header">
      <div className='logo-container'>
        <Link to ="/" className="Link">
          <img src={logo} alt="headerlogo" className="logo" />
        </Link>
      </div>
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={menuOpen ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </button>
      <div className={menuOpen ? 'menu-container open' : 'menu-container'} onClick={() => setMenuOpen(false)}>
          <Link to="/" className="Link">
            <div className="menu-item">Singles card</div>
          </Link>
          <Link to="/gradedcard" className="Link">
            <div className="menu-item">Graded card</div>
          </Link>
          <Link to="/booster" className="Link">
            <div className="menu-item">Booster boxes</div>
          </Link>
          <Link to="/mystery" className="Link">
            <div className="menu-item">Mystery packs</div>
          </Link>
        <a href="#contacts" className="menu-item" onClick={scrollToContacts}>Contacts</a>
      </div>
       <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by name"
          aria-label="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">
          Search
        </button>
      </form>
      <div className="icon-container">
        <Link to="/cart" className="cart-link">
          <img src={cartIcon} alt="Cart" className="icon" />
          {totalItemsInCart > 0 && <span className="cart-indicator">{totalItemsInCart}</span>}
        </Link>
        <ProfileMenu />
      </div>
    </div>
  );
}

export default Header;
