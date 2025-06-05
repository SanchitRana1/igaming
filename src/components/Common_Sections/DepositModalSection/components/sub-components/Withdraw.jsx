import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import { CommonStyleWrapper, WithdrawWrapper } from './style';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
import AlertIcon from '../../../../../assets/icons/Alert';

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

const networks = [
  { label: <span className="btn-text">Bitcoin</span>, value: 'btc' },
  { label: <span className="btn-text">Solana</span>, value: 'solana' },
  { label: <span className="btn-text">Sui Network</span>, value: 'sui' },
  { label: <span className="btn-text">United States Dollar</span>, value: 'usd' },
];

const Withdraw = () => {
  console.log();

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <WithdrawWrapper className="withdraw-wrapper">
        <Grid container spacing={1}>
          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="currency-dropdown-box">
              <Typography component="label" className="label-text">
                Withdraw Currency
              </Typography>
              <CurrencyDropdown btnText="Select Currency" menuItems={currencies} defaultSelected={currencies[2]} />
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="network-dropdown-box">
              <Typography component="label" className="label-text">
                Choose Coin Network
              </Typography>
              <CurrencyDropdown btnText="Currency" menuItems={networks} defaultSelected={networks[2]} />
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="textField"
              inputLabel="Withdrawal Address"
              placeholder="Fill in carefully according to the specific currency"
            />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box warning-box">
              <AlertIcon />
              <Typography variant="body1" className="text">
                For security purposes, large or suspicious withdrawal may take 1-6 hours for audit process. We
                appreciate your patience!
              </Typography>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="textField"
              inputLabel="Withdraw Amount "
              placeholder="Withdraw Amount"
              value="0"
            />
            <Box className="currency-amount-btn-box">
              <CustomButton buttonType="tertiary" fullWidth>
                Min
              </CustomButton>
              <CustomButton buttonType="tertiary" fullWidth>
                25%
              </CustomButton>
              <CustomButton buttonType="tertiary" fullWidth>
                50%
              </CustomButton>
              <CustomButton buttonType="tertiary" fullWidth>
                Max
              </CustomButton>
            </Box>

            <Box className="currency-amount-text-box">
              <Typography component="span" className="sub-label-text">
                Min:{' '}
                <Typography component="span" className="highlight-danger">
                  202 ZIL
                </Typography>
              </Typography>

              <Typography component="span" className="sub-label-text">
                Available:{' '}
                <Typography component="span" className="highlight-success">
                  0
                </Typography>
              </Typography>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomButton buttonType="primary" fullWidth>
              Withdraw
            </CustomButton>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box success-box">
              <ExclamationCircleIcon />
              <Typography variant="body1" className="text">
                For security purposes, large or suspicious withdrawal may take 1-6 hours for audit process. We
                appreciate your patience!
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </WithdrawWrapper>
    </CommonStyleWrapper>
  );
};

export default Withdraw;
