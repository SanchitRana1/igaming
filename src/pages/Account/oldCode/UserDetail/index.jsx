/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import React from 'react';
import { Box, Grid, Skeleton, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import Balance from './Balance';
import { toggleWithdrawDepositModal } from '../../../../redux-saga/UI/UI.redux';
import { formatCurrency, convertCurrency } from '../../../../helpers/helper';
import { CURRENCY_SYMBOL } from '../../../../constants';
// import { CURRENCY_SYMBOL } from '../../../constants';

const UserDetail = () => {
  const dispatch = useDispatch();
  const { userData, loading, walletAmount, activeWallet, activeFiatWallet, displayInFiat } = useSelector(
    (state) => state.user
  );
  const fiatSymbol = displayInFiat ? CURRENCY_SYMBOL?.[activeFiatWallet?.currency?.code] || '' : '';

  const cashAmount = convertCurrency({
    displayInFiat,
    activeWallet,
    activeFiatWallet,
    amount: Number(activeWallet?.amount || 0),
  });
  const nonCashAmount = convertCurrency({
    displayInFiat,
    activeWallet,
    activeFiatWallet,
    amount: Number(activeWallet?.nonCashAmount || 0),
  });

  const toggleDepositModal = () => {
    dispatch(toggleWithdrawDepositModal());
  };

  return (
    <Box className="text-box">
      <Typography variant="h1" className="user-name">
        {loading ? <Skeleton /> : userData?.username || ''}
      </Typography>
      <Grid container className="balance-rewards-wrap">
        <Grid item className="balance-rewards-box">
          <Balance
            walletAmount={formatCurrency(walletAmount)}
            title="Total Balance"
            loading={loading}
            activeWallet={activeWallet}
            fiatSymbol={fiatSymbol}
          />
        </Grid>

        <Grid item className="balance-rewards-box">
          <Balance
            walletAmount={formatCurrency(cashAmount)}
            title="Cash Balance"
            loading={loading}
            activeWallet={activeWallet}
            fiatSymbol={fiatSymbol}
          />
          <Typography
            variant="button"
            className="text-btn"
            onClick={() => {
              toggleDepositModal();
            }}
          >
            Add Funds+
          </Typography>
        </Grid>

        <Grid item className="balance-rewards-box">
          <Balance
            walletAmount={formatCurrency(nonCashAmount)}
            title="Bonus Balance"
            loading={loading}
            activeWallet={activeWallet}
            fiatSymbol={fiatSymbol}
          />
        </Grid>

        <Grid item className="balance-rewards-box">
          <Balance walletAmount={userData?.points || 0} title="Points" loading={loading} />
          {/* {userData?.points && Number(userData?.points) > 0 && (
            <Typography variant="button" className="text-btn">
              Redeem
            </Typography>
          )} */}
        </Grid>
      </Grid>
    </Box>
  );
};

export default UserDetail;
