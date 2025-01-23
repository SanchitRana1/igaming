/* eslint-disable template-curly-spacing */
import React from 'react';
import { Skeleton, Typography } from '@mui/material';

const Balance = ({ walletAmount, loading, title, activeWallet, fiatSymbol }) => (
  <>
    <Typography variant="subtitle1" className="title-text">
      {title} {activeWallet && activeWallet?.currency?.code ? `( ${activeWallet?.currency?.code} )` : ''}
    </Typography>
    <Typography variant="subtitle1" className="text">
      {loading ? <Skeleton /> : `${fiatSymbol || ''} ${walletAmount}`}
    </Typography>
  </>
);

export default Balance;
