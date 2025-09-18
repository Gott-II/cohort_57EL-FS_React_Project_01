import { useEffect, useState, FormEvent, ChangeEvent } from 'react';
import styles from './nationality.module.css';

interface CountryPrediction {
  country_id: string;
  probability: number;
}

export default function Nationality() {
  const [name, setName] = useState<string>('jack');
  const [nationalities, setNationalities] = useState<CountryPrediction[]>([]);
  const [message, setMessage] = useState<string>('');

  async function fetchNationality(nameToSearch: string) {
    try {
      const res = await fetch(`https://api.nationalize.io/?name=${nameToSearch}`);
      const data = await res.json();

      if (data.country.length === 0) {
        setMessage('Keine Daten gefunden.');
        setNationalities([]);
      } else {
        setNationalities(data.country);
        setMessage('');
      }
    } catch (error) {
      console.error('Fehler beim Abrufen der Nationalität:', error);
      setMessage('Fehler beim Abrufen der Daten.');
    }
  }

  useEffect(() => {
    fetchNationality(name);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchNationality(name);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>🌍 Nationalitäts-Vorhersage</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          value={name}
          onChange={handleChange}
          className={styles.input}
          placeholder="Name eingeben"
        />
        <button type="submit" className={styles.button}>
          Analysieren
        </button>
      </form>

      {message ? (
        <p className={styles.message}>{message}</p>
      ) : (
        <ul className={styles.list}>
          {nationalities.map((item, index) => (
            <li key={index} className={styles.listItem}>
              <span>
                <img
                  src={`https://flagcdn.com/24x18/${item.country_id.toLowerCase()}.png`}
                  alt={item.country_id}
                  className={styles.flag}
                />
                <strong>{item.country_id}</strong>: {(item.probability * 100).toFixed(2)}%
              </span>
              <div
                className={styles.bar}
                style={{ width: `${item.probability * 100}%` }}
              ></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


/*  Einzeilige Kommentare (//) 
    👉 Strg + / (Windows/Linux) 

Mehrere Zeilen markieren

Alt + Shift + A (Windows/Linux)



/* //*import { useEffect, useState } from "react";

 type Country = {
 country_id: string;
  probability: number;
};

//export default function Nationality() {
  const BASE_URL = "https://api.nationalize.io/?name=jack";

  const [countries, setCountries] = useState<Country[]>([]);

  async function fetchNationality() {
    const res = await fetch(BASE_URL);
    const obj = await res.json();
    console.log(obj);
    const { country } = obj;
    setCountries(country);
  }

  useEffect(() => {
    fetchNationality();
  }, []);

  return <div>
    <h2>Nationality by Name</h2>

    <input type="text" value={name} onChange={(e)=> setName(e.target.value)}/>
    
  </div>;
}
<ul>
        {countries.map((c) => (
          <li>{c.country_id}</li>
        ))}
      </ul>  */