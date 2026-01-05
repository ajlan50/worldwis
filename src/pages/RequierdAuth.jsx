import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useFeckAuth } from '../contexts/FackAuth';

const RequierdAuth = ({ children }) => {
  const { isAuthanticated } = useFeckAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthanticated) navigate('/', { replace: true });
  }, [navigate, isAuthanticated]);
  return <>{isAuthanticated ? children : null}</>;
};

export default RequierdAuth;
