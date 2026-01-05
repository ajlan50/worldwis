import React from 'react';
import { useSearchParams } from 'react-router';

export const useURLPosition = () => {
  const [searchParams2] = useSearchParams();
  const lat = searchParams2.get('lat');
  const lng = searchParams2.get('lng');
  return { lat, lng };
};
