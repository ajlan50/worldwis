// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useEffect, useState } from 'react';

import { useURLPosition } from '../hooks/useURLPosition.js';

import styles from './Form.module.css';
import 'react-datepicker/dist/react-datepicker.css';

import Button from './Button.jsx';
import ButtonBack from './ButtonBack.jsx';
import Message from '../components/Message';
import Spinner from '../components/Spinner';
import DatePicker from 'react-datepicker';
import { useCities } from '../contexts/CitiesContext.jsx';
import { useNavigate } from 'react-router';

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

function Form() {
  const [cityName, setCityName] = useState('');
  const [country, setCountry] = useState('');
  const [date, setDate] = useState(new Date());
  const [notes, setNotes] = useState('');
  const [emoji, setEmoji] = useState();
  const [isLoadingCity, setIsLoadingCity] = useState(false);
  const [errorCity, setErrorCity] = useState();

  const { lat: URL_lat, lng: URL_lng } = useURLPosition();
  const { isLoading: isLoadingSubmit, createCity } = useCities();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCity() {
      try {
        setIsLoadingCity(true);
        setErrorCity('');
        const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${URL_lat}&longitude=${URL_lng}`);
        const data = await res.json();
        console.log(data);
        if (!data.countryCode) throw new Error("That doesn't seem to be a city, Click some where else 😉");
        setCityName(data.cityName || data.locality || '');
        setCountry(data.countryName);
        setEmoji(convertToEmoji(data.countryCode));
      } catch (e) {
        setErrorCity(e.message);
        console.log(e.message);
      } finally {
        setIsLoadingCity(false);
      }
    }
    if (URL_lat && URL_lat) fetchCity();
  }, [URL_lat, URL_lng]);

  async function handelSubmit(e) {
    e.preventDefault();
    if (!cityName || !date) return;

    const newCity = {
      cityName,
      country,
      emoji,
      date,
      notes,
      position: {
        lat: URL_lat,
        lng: URL_lng,
      },
    };
    await createCity(newCity);
    navigate('/app/cities');
  }

  if (isLoadingCity) return <Spinner />;

  if (errorCity) return <Message message={errorCity} />;

  if (!(URL_lat && URL_lat)) return <Message message={'start by clicking some where in the map!'} />;

  return (
    <form className={`${styles.form}${isLoadingSubmit ? styles.loading : ''}`} onSubmit={handelSubmit}>
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input id="cityName" onChange={(e) => setCityName(e.target.value)} value={cityName} />
        <span className={styles.flag}>{emoji}</span>
      </div>

      <div className={styles.row}>
        <label htmlFor="date">When did you go to {cityName}?</label>
        <DatePicker id="date" selected={date} onChange={(date) => setDate(date)} dateFormat="dd/MM/YYYY" />
        {/* <input id="date" onChange={(e) => setDate(e.target.value)} value={date} /> */}
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {cityName}</label>
        <textarea id="notes" onChange={(e) => setNotes(e.target.value)} value={notes} />
      </div>

      <div className={styles.buttons}>
        <Button type="primary">Add</Button>
        <ButtonBack />
      </div>
    </form>
  );
}

export default Form;
