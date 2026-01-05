import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvent } from 'react-leaflet';

import styles from './Map.module.css';

import { useCities } from '../contexts/CitiesContext';
import { useGeolocation } from '../hooks/useGeolocation';
import Button from '../components/Button';
import { useURLPosition } from '../hooks/useURLPosition';
import User from './User';
const Map = () => {
  const { cities } = useCities();
  const [myPosition, setMyPosition] = useState([0, 0]);

  const { loading: geoLoading, error: geoError, position: geoPosition, getPosition } = useGeolocation();
  const { lat: URL_lat, lng: URL_lng } = useURLPosition();

  useEffect(() => {
    if (geoPosition) setMyPosition([geoPosition.lat, geoPosition.lng]);
  }, [geoPosition]);

  useEffect(() => {
    if (URL_lat && URL_lng) setMyPosition([URL_lat, URL_lng]);
  }, [URL_lat, URL_lng]);

  return (
    <div className={`${styles.mapContainer}`}>
      {!geoPosition && (
        <Button onClick={getPosition} type="position">
          {geoLoading ? 'loading...' : 'USE YUER POSITION'}
        </Button>
      )}
      <User />
      <MapContainer className={styles.map} center={myPosition} zoom={6} scrollWheelZoom={true}>
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png" />
        {cities.map((c) => (
          <Marker position={[c.position.lat, c.position.lng]} key={c.id}>
            <Popup>
              <p> {c.emoji}</p>
              <p>{c.cityName}</p>
              <p> {c.notes}</p>
            </Popup>
          </Marker>
        ))}
        <ChangeCenter position={myPosition} />
        <DetectClick />
      </MapContainer>
    </div>
  );
};

function ChangeCenter({ position }) {
  const map = useMap();
  map.setView(position);
  return null;
}

function DetectClick() {
  const navigate = useNavigate();

  useMapEvent({
    click: (e) => {
      navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    },
  });
}
export default Map;
