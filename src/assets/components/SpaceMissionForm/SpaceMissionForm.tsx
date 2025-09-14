import React, { useState } from 'react';
import type { ChangeEvent } from 'react';
import styles from './SpaceMissionForm.module.css';

const planets = ['Mars', 'Venus', 'Jupiter', 'Saturn'];

const SpaceMissionForm: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [planet, setPlanet] = useState<string>('Mars');

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handlePlanetChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPlanet(e.target.value);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>🚀 Space Mission Registration</h2>

      <label htmlFor="name" className={styles.label}>Astronaut Name:</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={handleNameChange}
        className={styles.input}
        placeholder="Enter your name"
      />

      <label htmlFor="planet" className={styles.label}>Destination Planet:</label>
      <select
        id="planet"
        value={planet}
        onChange={handlePlanetChange}
        className={styles.select}
      >
        {planets.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>

      <div className={styles.message}>
        {name.trim() === ''
          ? 'Please enter your name to begin your mission.'
          : `🧑‍🚀 Astronaut ${name} is headed to ${planet}!`}
      </div>
    </div>
  );
};

export default SpaceMissionForm;
