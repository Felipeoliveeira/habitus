import React from 'react';
import User from './User';
import BibleVerse from './BibleVerse';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.headerContainer}>
      <User />
      <BibleVerse />
    </header>
  );
};

export default Header;
