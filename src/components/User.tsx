import React, { useState, useEffect } from 'react';

const User: React.FC = () => {
  const [name, setName] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem('username');
    if (storedName) {
      setName(storedName);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('username', name);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="user-container">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
        />
        <button onClick={handleSave}>Salvar</button>
      </div>
    );
  }

  return (
    <div className="user-container">
      <span className="user-name">{name}</span>
      <button onClick={() => setIsEditing(true)}>Editar</button>
    </div>
  );
};

export default User;
