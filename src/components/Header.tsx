import React from 'react';
import User from './User';
import BibleVerse from './BibleVerse';
import '../styles/Header.css';

const Header: React.FC = () => {
  return (
    <header className="header-container">
      <User />
      <BibleVerse />
    </header>
  );
};

export default Header;
