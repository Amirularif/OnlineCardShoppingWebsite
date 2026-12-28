import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../Components/header';
import Footer from '../Components/footer';
import '../styles-coming-soon.css';

function MysteryPacks() {
  return (
    <div className="App">
      <Header />
      <div className="coming-soon">
        <div className="coming-soon-pack" aria-hidden="true">?</div>
        <h1>Mystery packs are coming soon</h1>
        <p>We are still choosing what goes inside. Check back later!</p>
        <Link to="/" className="coming-soon-link">Browse singles</Link>
      </div>
      <Footer />
    </div>
  );
}

export default MysteryPacks;
