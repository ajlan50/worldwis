import React, { useState } from 'react';

export const useGeolocation = (defaultPosition = null) => {
  const [error, setError] = useState();
  const [position, setPositoin] = useState(defaultPosition);
  const [loading, setLoading] = useState(false);

  function getPosition() {
    if (!navigator?.geolocation) {
      setError('this Browser Does not have geolocation !');
    } else {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPositoin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLoading(false);
        },
        (error) => {
          setError(error.message);
          setLoading(false);
        }
      );
    }
  }

  return { loading, error, position, getPosition };
};
