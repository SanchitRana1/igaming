import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLimits } from '../../../redux-saga/sportsbook/betslip/betslip.redux';
import { convertCurrency } from '../../../helpers/helper';

const Settings = () => {
  const dispatch = useDispatch();
  const oddFormat = useSelector((state) => state.UI.oddFormat);
  const settings = useSelector((state) => state.sportsbook.setting.settings);
  const { userWallets, activeWallet, activeFiatWallet, displayInFiat } = useSelector((state) => state.user);

  useEffect(() => {
    if (settings && userWallets) {
      const maxBet =
        convertCurrency({
          amount: Number(settings?.maxBet?.[ activeWallet?.currency?.code || '' ] || 100000),
          activeWallet,
          activeFiatWallet,
          displayInFiat,
        }).toFixed(9) || 0;
      const minBet =
        convertCurrency({
          amount: Number(settings?.minBet?.[ activeWallet?.currency?.code || '' ] || 0),
          activeWallet,
          activeFiatWallet,
          displayInFiat,
        }).toFixed(9) || 0;
      const maxWin =
        convertCurrency({
          amount: Number(settings?.maxWin?.[ activeWallet?.currency?.code || '' ] || 100000),
          activeWallet,
          activeFiatWallet,
          displayInFiat,
        }).toFixed(9) || 0;

      dispatch(
        setLimits({
          limits: {
            maxBet,
            minBet,
            maxWin,
            minOdd: settings?.minOdd,
            maxOdd: settings?.maxOdd,
          },
        })
      );
    }
  }, [
    settings,
    userWallets,
    activeWallet?.currency?.code,
    dispatch,
    activeFiatWallet,
    activeWallet,
    displayInFiat,
    oddFormat,
  ]);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <></>;
};

export default Settings;
