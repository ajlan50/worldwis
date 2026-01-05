import React from 'react';
import { Link } from 'react-router';
import { useCities } from '../contexts/CitiesContext';
import styles from './CityItem.module.css';

const formatDate = (date) => {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};
const CityItem = ({ city }) => {
  const { currentCity, deleteCity } = useCities();
  const { id, cityName, emoji, date, position } = city;
  function handelDelete(e) {
    e.stopPropagation();
    deleteCity(id);
  }
  return (
    <>
      <li className={`${styles.cityItem} ${id === currentCity.id ? styles['cityItem--active'] : ''}`}>
        <Link to={`${id}?lat=${position.lat}&lng=${position.lng}`}>
          <span className={styles.emoji}> {emoji}</span>
          <h3 className={styles.name}> {cityName}</h3>
          <time className={styles.date}> ({formatDate(date)})</time>
        </Link>
        <button onClick={handelDelete} className={styles.deleteBtn}>
          &times;
        </button>
      </li>
    </>
  );
};

export default CityItem;
