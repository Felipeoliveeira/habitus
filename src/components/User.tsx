import React, { useState, useEffect } from 'react';
import styles from './User.module.css';

const User: React.FC = () => {
  const [name, setName] = useState('');

  useEffect(() => {
    const storedName = localStorage.getItem('username');
    if (storedName) {
      setName(storedName);
    }
  }, []);

  return (
    <div>
      <span className={styles.userName}>{name}</span>
    </div>
  );
};

export default User;
