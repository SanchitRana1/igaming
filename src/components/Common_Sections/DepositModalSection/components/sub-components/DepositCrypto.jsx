import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import CustomChip from '../../../../Common_UI/CustomChip/CustomChip';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import CopyIcon from '../../../../../assets/icons/Copy';
import ChevronDownIcon from '../../../../../assets/icons/Chevron-Down';
import { CommonStyleWrapper, DepositWrapper } from './style';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';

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

const DepositCrypto = () => {
  const isActive = false;

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <DepositWrapper className="deposit-wrapper">
        <Box className="multi-currencies-box">
          {[...Array(4)].map((_, index) => (
            <CustomChip
              key={index}
              chipType={isActive ? 'secondary' : 'primary'}
              avatar={<img src="/assets/images/stock-images/currency-bitcoin-img.webp" alt="Currency" />}
              label="BTC"
            />
          ))}

          <CustomChip
            chipType={isActive ? 'secondary' : 'primary'}
            avatar={
              <Box className="img-box">
                <img src="/assets/images/stock-images/currency-bitcoin-img.webp" alt="Currency" />
                <img src="/assets/images/stock-images/currency-solana-img.webp" alt="Currency" />
                <img src="/assets/images/stock-images/currency-sui-img.webp" alt="Currency" />
                <img src="/assets/images/stock-images/currency-usd-img.webp" alt="Currency" />
              </Box>
            }
            label={
              <>
                Currency <ChevronDownIcon className="dropdown-icon" />
              </>
            }
            className="more-currencies-chip"
          />
        </Box>

        <Grid container spacing={1}>
          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="add-currency-box">
              <Typography variant="body1" className="add-currency-text">
                Didn&#39;t see your currency?
              </Typography>

              <Box className="add-new-currency-dropdown-box">
                <CurrencyDropdown
                  buttonType="textButton"
                  btnText="Add here"
                  menuItems={currencies}
                  showSelectedText={false}
                />
              </Box>
            </Box>
          </Grid>

          <Grid item md={6} sm={6} xs={6} us={6}>
            <Box className="currency-dropdown-box">
              <Typography component="label" className="label-text">
                Deposit Currency
              </Typography>
              <CurrencyDropdown btnText="Select Currency" menuItems={currencies} defaultSelected={currencies[2]} />
            </Box>
          </Grid>

          <Grid item md={6} sm={6} xs={6} us={6}>
            <Box className="network-dropdown-box">
              <Typography component="label" className="label-text">
                Choose Coin Network
              </Typography>
              <CurrencyDropdown btnText="Currency" menuItems={networks} defaultSelected={networks[2]} />
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box warning-box" sx={{ alignItems: 'center !important' }}>
              <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="Currency" />
              <Typography variant="body1" className="text">
                Get extra <Typography component="span">100%</Typography> bonus +{' '}
                <Typography component="span">100 FS</Typography> on minimum of{' '}
                <Typography component="span">0.10 SOL</Typography> deposit.
              </Typography>
            </Box>
          </Grid>

          <Grid item md={3} sm={4} xs={5} us={12}>
            <Box className="qr-code-box" />
          </Grid>

          <Grid item md={9} sm={8} xs={7} us={12}>
            <Box className="deposit-address-box">
              <Typography component="label" className="label-text">
                Deposit Address
              </Typography>
              <Typography className="address-text">
                eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkR1bW15IFVzZXIiLCJpYXQiOjE2MjAwMDAwMDB9
              </Typography>

              <CustomButton buttonType="primary" startIcon={<CopyIcon />}>
                Copy Address
              </CustomButton>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box success-box">
              <ExclamationCircleIcon />
              <Typography variant="body1" className="text">
                Send only ZIL to this deposit address. Transfers below 20 ZIL will not be credited.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </DepositWrapper>
    </CommonStyleWrapper>
  );
};

export default DepositCrypto;
