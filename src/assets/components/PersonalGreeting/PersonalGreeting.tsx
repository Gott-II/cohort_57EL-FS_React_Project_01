import { useState } from 'react';
import styles from './PersonalGreeting.module.css';

export default function PersonalGreeting() {
  const [name, setName] = useState('Jown Dowson');
  return (
    <div className={styles.conteiner}>
      <h1>It is nice to meet you, {name} !</h1>
      {
        /* <button onClick={() => setName('User')}>Change Name</button> */
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      }
    </div>
  );
}
