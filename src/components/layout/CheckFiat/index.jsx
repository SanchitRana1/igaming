import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateCurrencyAmount } from '../../../redux-saga/sportsbook/betslip/betslip.redux';

const CheckFiat = () => {
  const dispatch = useDispatch();
  const activeWallet = useSelector((state) => state.user.activeWallet);
  const displayInFiat = useSelector((state) => state.user.displayInFiat);
  const activeFiatWallet = useSelector((state) => state.user.activeFiatWallet);

  useEffect(() => {
    if (activeWallet && activeFiatWallet) {
      dispatch(updateCurrencyAmount({ displayInFiat, activeWallet, activeFiatWallet }));
    }
  }, [ dispatch, displayInFiat, activeFiatWallet, activeWallet ]);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <></>;
};

export default CheckFiat;
