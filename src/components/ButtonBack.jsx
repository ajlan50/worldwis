import React from 'react';
import { useNavigate } from 'react-router';
import Button from './Button';

const ButtonBack = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Button
        onClick={(e) => {
          e.preventDefault(); 
          navigate(-1);
        }}
        type="back"
      >
        &larr; Back
      </Button>
    </div>
  );
};

export default ButtonBack;
