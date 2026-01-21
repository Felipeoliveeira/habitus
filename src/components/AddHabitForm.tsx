import React, { useState } from 'react';
import '../styles/AddHabitForm.css';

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
    <form className="add-habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-habit-input"
        placeholder="Adicionar um novo hábito"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="add-habit-button" type="submit">Adicionar</button>
    </form>
  );
};

export default AddHabitForm;
