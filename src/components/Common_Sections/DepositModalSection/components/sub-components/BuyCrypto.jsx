import React, { useState } from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import { BuyCryptoWrapper, CommonStyleWrapper } from './style';
import CurrencyDropdown from '../child-components/CurrencyDropdown';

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

const BuyCrypto = () => {
  const [agreed, setAgreed] = useState(false);

  const handleCheckboxChange = (event) => {
    setAgreed(event.target.checked);
  };

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <BuyCryptoWrapper className="buy-crypto-wrapper">
        <Grid container spacing={1}>
          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="textField"
              inputLabel="You pay with"
              placeholder="You pay with"
              value="0"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CurrencyDropdown
                      btnText="Select Currency"
                      menuItems={currencies}
                      defaultSelected={currencies[2]}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="textField"
              inputLabel="Estimate to pbtain"
              placeholder="Estimate to pbtain"
              value="0"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CurrencyDropdown
                      btnText="Select Currency"
                      menuItems={currencies}
                      defaultSelected={currencies[2]}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box sx={{ borderTop: '1px solid rgb(53, 73, 105)', paddingTop: '0.5rem' }}>
              <Box className="currency-amount-text-box">
                <Typography component="span" className="sub-label-text">
                  Estimate Total (including fee)
                </Typography>

                <Typography component="span" className="sub-label-text highlight">
                  2,200 INR
                </Typography>
              </Box>

              <Box className="currency-amount-text-box">
                <Typography component="span" className="sub-label-text">
                  Estimate to obtain
                </Typography>

                <Typography component="span" className="sub-label-text highlight-success">
                  22.42 USDT
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box success-box">
              <ExclamationCircleIcon />
              <Typography variant="body1" className="text">
                Depending on the blockchain, the deposit may take a few minutes to 1 hour to arrive.
              </Typography>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="checkboxField"
              checkboxLabel={
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                  I have read and agree to the
                  <CustomButton buttonType="textButton">disclaimer</CustomButton>.
                </Box>
              }
              value={agreed}
              onChange={handleCheckboxChange}
              defaultChecked={false}
              name="termsAgreement"
              labelPlacement="end" // optional: 'end' | 'start' | 'top' | 'bottom'
            />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomButton buttonType="primary" fullWidth>
              Buy Crypto
            </CustomButton>
          </Grid>
        </Grid>
      </BuyCryptoWrapper>
    </CommonStyleWrapper>
  );
};

export default BuyCrypto;
