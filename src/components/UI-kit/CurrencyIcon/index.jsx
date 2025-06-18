import React from 'react';
import { useSelector } from 'react-redux';
import CurrencyNameWrapper from './style';

const CurrencyName = ({ sx }) => {
  const activeWallet = useSelector((state) => state.user.activeWallet);
  // const displayInFiat = useSelector((state) => state.user.displayInFiat);
  // const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);
  // eslint-disable-next-line react/jsx-no-useless-fragment
  return (
    <CurrencyNameWrapper sx={sx}>
      <img
        // src={(displayInFiat ? activeFiatWallet?.Currency?.symbol : activeWallet?.Currency?.symbol) || ''}
        src={activeWallet?.Currency?.symbol || '/assets/images/stock-images/dollar-yellow.webp'}
        alt="Currency"
      />
    </CurrencyNameWrapper>
  );
};

export default CurrencyName;
