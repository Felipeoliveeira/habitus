import React from 'react';
import Habit from './Habit';
import styles from './HabitList.module.css';

interface HabitListProps {
  habits: { id: number; name: string }[];
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const HabitList: React.FC<HabitListProps> = ({ habits, onDelete, onEdit }) => {
  return (
    <div className={styles.habitListContainer}>
      {habits.map((habit) => (
        <Habit key={habit.id} habit={habit} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default HabitList;
