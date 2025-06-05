import React, { useState } from 'react';
import { Box, Grid, InputAdornment, Typography } from '@mui/material';
import CurrencyDropdown from '../child-components/CurrencyDropdown';
import { CommonStyleWrapper, TipWrapper } from './style';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';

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

const Tip = () => {
  const [isToggled, setIsToggled] = useState(false);

  const handleSwitchChange = (event) => {
    setIsToggled(event.target.checked);
  };

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <TipWrapper className="tip-wrapper">
        <Grid container spacing={1}>
          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="currency-dropdown-box">
              <Typography component="label" className="label-text">
                Currency
              </Typography>
              <CurrencyDropdown btnText="Select Currency" menuItems={currencies} defaultSelected={currencies[2]} />
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField inputType="textField" inputLabel="Username" placeholder="Enter Username" required />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="textField"
              inputLabel="Amount"
              inputSubLabel="0.00000000 BTC"
              placeholder="Enter Value"
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Box className="icon-box">
                      <img src="/assets/images/stock-images/currency-bitcoin-img.webp" alt="Currency" />
                    </Box>
                  </InputAdornment>
                ),
              }}
            />

            <CustomTextField
              inputType="switchField"
              switchLabel="Public Tip"
              switchChecked={isToggled}
              onChange={handleSwitchChange}
            />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomButton buttonType="primary" fullWidth>
              Send Tip
            </CustomButton>
          </Grid>
        </Grid>
      </TipWrapper>
    </CommonStyleWrapper>
  );
};

export default Tip;
