import React from 'react';
import { Box, keyframes } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
`;

const ThreeDotLoader = () => {
  const dots = [0, 0.16, 0.32]; // animation delays for each dot

  return (
    <Box display="flex" justifyContent="center" alignItems="center">
      {dots.map((delay) => (
        <Box
          key={uuidv4()}
          sx={{
            width: '12px',
            height: '12px',
            margin: '0 6px',
            borderRadius: '50%',
            backgroundColor: '#fff',
            animation: `${bounce} 1.4s infinite ease-in-out`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </Box>
  );
};

export default ThreeDotLoader;
