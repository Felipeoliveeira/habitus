import React, { useState, useEffect } from 'react';
import styles from './BibleVerse.module.css';

const BibleVerse: React.FC = () => {
  const [verse, setVerse] = useState('');

  useEffect(() => {
    // List of verses to choose from
    const verses = [
      'João 3:16',
      'Romanos 8:28',
      'Filipenses 4:13',
      'Provérbios 3:5-6',
      'Jeremias 29:11',
      '1 Coríntios 10:31',
      'Salmos 23:1',
      'Gálatas 5:22-23'
    ];
    const randomVerse = verses[Math.floor(Math.random() * verses.length)];

    fetch(`https://bible-api.com/${encodeURIComponent(randomVerse)}?translation=almeida`)
      .then((response) => response.json())
      .then((data) => {
        setVerse(`"${data.text}" - ${data.reference}`);
      })
      .catch((error) => {
        console.error('Error fetching Bible verse:', error);
        setVerse('Não foi possível carregar o versículo.');
      });
  }, []);

  return (
    <div className={styles.verseContainer}>
      <p>{verse}</p>
    </div>
  );
};

export default BibleVerse;
