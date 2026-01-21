import React, { useState } from 'react';
import styles from './AddHabitForm.module.css';

interface AddHabitFormProps {
  onAdd: (name: string) => void;
}

const AddHabitForm: React.FC<AddHabitFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name);
    setName('');
  };

  return (
    <form className={styles.glassCard} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.styledInput}
        placeholder="Adicionar um novo hábito"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className={styles.styledButton} type="submit">Adicionar</button>
    </form>
  );
};

export default AddHabitForm;
