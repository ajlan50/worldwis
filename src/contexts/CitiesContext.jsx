import { createContext, useCallback, useContext, useEffect, useReducer } from 'react';

const CitiesContext = createContext();

const BASE_URL = 'http://localhost:9000';

const iniailState = {
  isLoading: false,
  cities: [],
  currentCity: {},
  error: '',
};

function Reducer(state, { type, payload }) {
  console.log(payload);
  switch (type) {
    case 'loading':
      return { ...state, isLoading: true };
    case 'cities/loaded':
      return { ...state, isLoading: false, cities: payload };
    case 'city/loaded':
      return { ...state, isLoading: false, currentCity: payload };
    case 'city/created':
      return { ...state, isLoading: false, currentCity: payload };

    case 'city/deleted':
      return { ...state, isLoading: false, currentCity: {} };
    case 'rejected':
      return { ...state, isLoading: false, error: payload };
  }
}

const CitiesProvider = ({ children }) => {
  const [{ isLoading, error, cities, currentCity }, dispach] = useReducer(Reducer, iniailState);

  useEffect(() => {
    loadCities();
  }, []);

  async function loadCities() {
    try {
      dispach({ type: 'loading' });
      let response = await fetch(`${BASE_URL}/cities`);
      let data = await response.json();
      dispach({ type: 'cities/loaded', payload: data });
    } catch (e) {
      dispach({ type: 'rejected', payload: 'some thing wrong when loading the cities' });
    }
  }

  const getCity = useCallback(
    async function getCity(id) {
      if (+id === +currentCity.id) return;
      try {
        dispach({ type: 'loading' });
        let response = await fetch(`${BASE_URL}/cities/${id}`);
        console.log(response);
        let data = await response.json();
        dispach({ type: 'city/loaded', payload: data });
      } catch (e) {
        console.log(e);
        dispach({ type: 'rejected', payload: 'There was an error loading the city...' });
      }
    },
    [currentCity.id]
  );

  async function createCity(newCity) {
    try {
      dispach({ type: 'loading' });
      let response = await fetch(`${BASE_URL}/cities`, {
        method: 'POST',
        body: JSON.stringify(newCity),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('some thing wrong happend');
      let data = await response.json();
      dispach({ type: 'city/created', payload: data });
      loadCities();
    } catch (e) {
      dispach({ type: 'rejected', payload: 'There was an error creating the city...' });
    }
  }

  async function deleteCity(id) {
    try {
      dispach({ type: 'loading' });
      let response = await fetch(`${BASE_URL}/cities/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('some thing wrong happend');
      let data = await response.json();
      dispach({ type: 'city/deleted', payload: data });
      loadCities();
    } catch (e) {
      dispach({ type: 'rejected', payload: 'There was an error deleting the city...' });
    }
  }

  return <CitiesContext.Provider value={{ cities, isLoading, getCity, error, createCity, deleteCity, currentCity }}>{children}</CitiesContext.Provider>;
};

function useCities() {
  const context = useContext(CitiesContext);
  if (!context) throw new Error("Cities Context Is Used Outside It's Provider ");
  return context;
}

export { CitiesProvider, useCities };
