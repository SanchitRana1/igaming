import { Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';

const CurrencyName = ({ sx }) => {
  const activeWallet = useSelector((state) => state.user.activeWallet);
  const displayInFiat = useSelector((state) => state.user.displayInFiat);
  const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);
  // eslint-disable-next-line react/jsx-no-useless-fragment
  return (
    <Box
      sx={{
        width: 'auto',
        height: '2.5rem',
        color: 'rgb(255, 167, 38)',
        fontSize: '0.75rem',
        fontWeight: '500',
        lineHeight: '1',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0.625rem',
        ...sx,
      }}
    >
      <img
        src={(displayInFiat ? activeFiatWallet?.Currency?.symbol : activeWallet?.Currency?.symbol) || ''}
        alt="Currency"
      />
    </Box>
  );
};

export default CurrencyName;
