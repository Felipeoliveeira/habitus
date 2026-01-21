import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Landing.module.css';

const Landing = () => {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem('username', name);
      navigate('/dashboard');
    }
  };

  return (
    <div className={styles.landingContainer}>
      <form onSubmit={handleSubmit} className={styles.glassCard}>
        <h1 className={styles.title}>Qual o seu nome?</h1>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
          className={styles.styledInput}
        />
        <button type="submit" className={styles.styledButton}>Entrar</button>
      </form>
    </div>
  );
};

export default Landing;

