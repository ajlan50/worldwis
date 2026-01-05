import React from 'react';
import Spinner from './Spinner.jsx';
import Message from './Message.jsx';
import CountryItem from './CountryItem.jsx';
import styles from './CountryList.module.css';
import { useCities } from '../contexts/CitiesContext.jsx';

const CountryList = () => {
  const { cities, isLoading } = useCities();

  if (isLoading)
    return (
      <>
        <Spinner />
      </>
    );

  if (!cities.length)
    return (
      <>
        <Message message="There is no countries, Please select a country in  the map! " />
      </>
    );
  const countries = cities.reduce((arr, city) => {
    if (!arr.map((pbj) => pbj.country).includes(city.country)) {
      return [...arr, { country: city.country, emoji: city.emoji }];
    } else return arr;
  }, []);

  return (
    <div className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem country={country} key={country.country} />
      ))}
    </div>
  );
};

export default CountryList;
