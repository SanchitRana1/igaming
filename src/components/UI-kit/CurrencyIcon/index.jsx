import React from 'react';
import { useSelector } from 'react-redux';

const CurrencyIcon = () => {
  const activeWallet = useSelector((state) => state.user.activeWallet);
  const displayInFiat = useSelector((state) => state.user.displayInFiat);
  const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);
  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{(displayInFiat ? activeFiatWallet?.currency?.code : activeWallet?.currency?.code) || ''}</>;
};

export default CurrencyIcon;
