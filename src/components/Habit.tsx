import React, { useState } from 'react';
import styles from './Habit.module.css';
import { FaDumbbell, FaBook, FaBrain, FaEdit, FaTrash, FaCheck } from 'react-icons/fa';

const getHabitIcon = (name: string) => {
  const lowerCaseName = name.toLowerCase();
  if (lowerCaseName.includes('muay thai')) return <FaDumbbell />;
  if (lowerCaseName.includes('marketing')) return <FaBook />;
  return <FaBrain />;
};

interface HabitProps {
  habit: { id: number; name: string };
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const Habit: React.FC<HabitProps> = ({ habit, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(habit.name);
  const [progress, setProgress] = useState(0);

  const handleEdit = () => {
    onEdit(habit.id, name);
    setIsEditing(false);
  };

  const completeHabit = () => {
    setProgress(progress >= 100 ? 0 : progress + 20);
  }

  return (
    <div className={styles.habitCard}>
      <div className={styles.habitHeader}>
        {getHabitIcon(habit.name)}
        <span>{habit.name}</span>
      </div>
      
      <div className={styles.progressBarContainer}>
        <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
      </div>

      <div className={styles.actionButtons}>
        <button onClick={completeHabit} title="Completar" className={styles.iconButton}><FaCheck /></button>
        <div>
          <button onClick={() => setIsEditing(!isEditing)} title="Editar" className={styles.iconButton}><FaEdit /></button>
          <button onClick={() => onDelete(habit.id)} title="Deletar" className={styles.iconButton}><FaTrash /></button>
        </div>
      </div>

      {isEditing && (
        <div className={styles.editContainer}>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={styles.editInput} />
          <button onClick={handleEdit} className={styles.editButton}>Salvar</button>
        </div>
      )}
    </div>
  );
};

export default Habit;

