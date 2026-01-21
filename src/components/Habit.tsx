import React from 'react';
import '../styles/Habit.css';

interface HabitProps {
  habit: { id: number; name: string };
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

const Habit: React.FC<HabitProps> = ({ habit, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [name, setName] = React.useState(habit.name);

  const handleEdit = () => {
    onEdit(habit.id, name);
    setIsEditing(false);
  };

  return (
    <div className="habit-container">
      {isEditing ? (
        <input
          type="text"
          className="habit-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      ) : (
        <span className="habit-name">{habit.name}</span>
      )}
      <div className="habit-buttons">
        {isEditing ? (
          <button onClick={handleEdit}>Salvar</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Editar</button>
        )}
        <button onClick={() => onDelete(habit.id)}>Deletar</button>
      </div>
    </div>
  );
};

export default Habit;
