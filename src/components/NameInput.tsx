import React, { useState } from 'react';
import '../styles/NameInput.css';

interface NameInputProps {
  onNameSubmit: (name: string) => void;
}

const NameInput: React.FC<NameInputProps> = ({ onNameSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onNameSubmit(name);
  };

  return (
    <div className="name-input-container">
      <h1>Bem-vindo ao Habitus</h1>
      <p>Como podemos te chamar?</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Continuar</button>
      </form>
    </div>
  );
};

export default NameInput;
