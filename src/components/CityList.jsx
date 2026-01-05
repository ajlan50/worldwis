import React from 'react';
import City from './City.jsx';
import Spinner from './Spinner.jsx';
import Message from './Message.jsx';
import CityItem from './CityItem.jsx';
import styles from './CityList.module.css';
import { useCities } from '../contexts/CitiesContext.jsx';

const CityList = () => {
  const { cities, isLoading } = useCities();
  console.log(cities);
  console.log(isLoading);

  if (isLoading)
    return (
      <>
        <Spinner />
      </>
    );

  if (!cities.length)
    return (
      <>
        <Message message="There is no city, Please select a city in  the map!  " />
      </>
    );

  return (
    <div className={styles.cityList}>
      {cities.map((c) => (
        <CityItem key={c.id} city={c} />
      ))}
    </div>
  );
};

export default CityList;
