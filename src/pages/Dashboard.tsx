import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import AddHabitForm from '../components/AddHabitForm';
import HabitList from '../components/HabitList';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const [habits, setHabits] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    const storedHabits = localStorage.getItem('habits');
    if (storedHabits) {
      setHabits(JSON.parse(storedHabits));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = (name: string) => {
    const newHabit = {
      id: Date.now(),
      name,
    };
    setHabits([...habits, newHabit]);
  };

  const deleteHabit = (id: number) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  const editHabit = (id: number, newName: string) => {
    setHabits(
      habits.map((habit) => (habit.id === id ? { ...habit, name: newName } : habit))
    );
  };

  return (
    <div className={styles.dashboardContainer}>
      <Header />
      <h1 className={styles.title}>Seus Hábitos</h1>
      <AddHabitForm onAdd={addHabit} />
      <HabitList habits={habits} onDelete={deleteHabit} onEdit={editHabit} />
    </div>
  );
};

export default Dashboard;
