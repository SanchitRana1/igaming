import React, { useState } from 'react';
import { Box, Grid, MenuItem, Typography } from '@mui/material';
import { BuyCryptoWrapper, CommonStyleWrapper } from './style';
import CustomChip from '../../../../Common_UI/CustomChip/CustomChip';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import CustomMenu from '../../../../Common_UI/CustomMenu/CustomMenu';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CopyIcon from '../../../../../assets/icons/Copy';

const currencyOptions = [
  { label: 'USD - US Dollar', value: 'usd' },
  { label: 'EUR - Euro', value: 'eur' },
  { label: 'INR - Indian Rupee', value: 'inr' },
];

const networkOptions = [
  { label: 'Ethereum', value: 'eth' },
  { label: 'Binance Smart Chain', value: 'bsc' },
  { label: 'Polygon', value: 'polygon' },
];

const BuyCrypto = () => {
  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const [currencyInput, setCurrencyInput] = useState('');

  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const [networkInput, setNetworkInput] = useState('');

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <BuyCryptoWrapper className="buy-crypto-wrapper">
        <Box className="multi-currencies-box">
          {[...Array(4)].map((_, index) => (
            <CustomChip
              key={index}
              chipType="secondary"
              avatar={<img src="/assets/images/stock-images/currency-bitcoin-img.webp" alt="Currency" />}
              label="Currency"
            />
          ))}
        </Box>

        <Grid container spacing={1}>
          <Grid item md={12} us={12}>
            <Box className="add-currency-box">
              <Typography variant="body1" className="add-currency-text">
                Didn&#39;t see your currency?
              </Typography>

              <Box className="add-new-currency-dropdown-box">
                <CustomButton buttonType="textButton" onClick={handleOpen}>
                  Add here
                </CustomButton>
                <CustomMenu
                  id="customized-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                  MenuListProps={{
                    'aria-labelledby': 'common-menu-button',
                  }}
                  transformOrigin={{ horizontal: 'center', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
                  classCustomMenu="add-new-currency-dropdown-menu"
                >
                  <MenuItem onClick={handleClose}>Option 1</MenuItem>
                  <MenuItem onClick={handleClose}>Option 2</MenuItem>
                  <MenuItem onClick={handleClose}>Logout</MenuItem>
                </CustomMenu>
              </Box>
            </Box>
          </Grid>

          <Grid item md={6} us={6}>
            <CustomTextField
              inputType="autocompleteField"
              id="currency-autocomplete"
              inputLabel="Deposit Currency"
              placeholder="Choose a currency"
              value={selectedCurrency}
              inputValue={currencyInput}
              options={currencyOptions}
              onChange={(e, newValue) => setSelectedCurrency(newValue)}
              onInputChange={(e, newInputValue) => setCurrencyInput(newInputValue)}
              getOptionLabel={(option) => option.label || ''}
              name="currency"
              required
            />
          </Grid>

          <Grid item md={6} us={6}>
            <CustomTextField
              inputType="autocompleteField"
              id="network-autocomplete"
              inputLabel="Choose Network"
              placeholder="Choose a network"
              value={selectedNetwork}
              inputValue={networkInput}
              options={networkOptions}
              onChange={(e, newValue) => setSelectedNetwork(newValue)}
              onInputChange={(e, newInputValue) => setNetworkInput(newInputValue)}
              getOptionLabel={(option) => option.label || ''}
              name="network"
              required
            />
          </Grid>

          <Grid item md={12} us={12}>
            <Box className="bonus-text-box">
              <Box className="img-box">
                <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="Currency" />
              </Box>

              <Typography variant="body1" className="text">
                Get extra <Typography component="span">100%</Typography> bonus +{' '}
                <Typography component="span">100 FS</Typography> on minimum of{' '}
                <Typography component="span">0.10 SOL</Typography> deposit.
              </Typography>
            </Box>
          </Grid>

          <Grid item md={5} us={5}>
            <Box className="qr-code-box" />
          </Grid>

          <Grid item md={7} us={7}>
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
        </Grid>
      </BuyCryptoWrapper>
    </CommonStyleWrapper>
  );
};

export default BuyCrypto;
