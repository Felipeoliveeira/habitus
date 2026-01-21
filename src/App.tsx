import React, { useState, useEffect } from 'react';
import HabitList from './components/HabitList';
import AddHabitForm from './components/AddHabitForm';
import Header from './components/Header';
import NameInput from './components/NameInput';
import './styles/App.css';

function App() {
  const [username, setUsername] = useState('');
  const [habits, setHabits] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
    }

    const storedHabits = localStorage.getItem('habits');
    if (storedHabits) {
      setHabits(JSON.parse(storedHabits));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const handleNameSubmit = (name: string) => {
    localStorage.setItem('username', name);
    setUsername(name);
  };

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

  if (!username) {
    return <NameInput onNameSubmit={handleNameSubmit} />;
  }

  return (
    <div>
      <Header />
      <h1>Seus Hábitos</h1>
      <AddHabitForm onAdd={addHabit} />
      <HabitList habits={habits} onDelete={deleteHabit} onEdit={editHabit} />
    </div>
  );
}

export default App;
