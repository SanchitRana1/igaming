import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import { CommonStyleWrapper, DepositWrapper } from './style';
import CurrencyAccordion from '../child-components/CurrencyAccordion';

const currencies = [
  {
    label: (
      <>
        <img src="/assets/images/stock-images/currency-bitcoin-img.webp" alt="Currency" />
        <span className="btn-text">BTC</span>
      </>
    ),
    value: 'btc',
  },
  {
    label: (
      <>
        <img src="/assets/images/stock-images/currency-solana-img.webp" alt="Currency" />
        <span className="btn-text">Solana</span>
      </>
    ),
    value: 'sol',
  },
  {
    label: (
      <>
        <img src="/assets/images/stock-images/currency-sui-img.webp" alt="Currency" />
        <span className="btn-text">SUI</span>
      </>
    ),
    value: 'sui',
  },
  {
    label: (
      <>
        <img src="/assets/images/stock-images/currency-usd-img.webp" alt="Currency" />
        <span className="btn-text">USD</span>
      </>
    ),
    value: 'usd',
  },
];

const DepositFiat = () => {
  console.log();

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <DepositWrapper className="deposit-wrapper">
        <Grid container spacing={1}>
          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="currency-dropdown-box">
              <Typography component="label" className="label-text">
                Deposit Currency
              </Typography>
              <CurrencyDropdown btnText="Select Currency" menuItems={currencies} defaultSelected={currencies[2]} />
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box warning-box" sx={{ alignItems: 'center !important' }}>
              <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="Currency" />
              <Typography variant="body1" className="text">
                Get extra <Typography component="span">100%</Typography> bonus on minimum of{' '}
                <Typography component="span">₹1,048.25</Typography> deposit.
              </Typography>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="currency-dropdown-box">
              <Typography component="label" className="label-text">
                Deposit Method
              </Typography>

              <CurrencyAccordion />
            </Box>
          </Grid>
        </Grid>
      </DepositWrapper>
    </CommonStyleWrapper>
  );
};

export default DepositFiat;
