/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, InputAdornment, MenuItem, Typography } from '@mui/material';
import { CustomSkewMainDarkButton } from '../../../common-ui/CustomButtons/CustomButton';
import { CustomTextField } from '../../../common-ui/CustomFormInputs/CustomFormInputs';
import { WalletDropdownWrapper } from './style';
import { BitcoinIcon, SearchIcon } from '../../../../assets/icons';
import CustomSwitch from '../../../common-ui/CustomSwitch/CustomSwitch';
import {
  setDefaultCurrencyStart,
  setDisplayInFiat,
  updateActiveWallet,
  updateWalletBalance,
} from '../../../../redux-saga/user/user.redux';
import { toggleFiatModal } from '../../../../redux-saga/UI/UI.redux';
import { updateCurrencyAmount } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { getLocalStorage, setLocalStorage } from '../../../../utils/storage';
import { formatCurrency, convertCurrency } from '../../../../helpers/helper';
import { CURRENCY_SYMBOL } from '../../../../constants';

const Wallet = () => {
  const dispatch = useDispatch();
  const { userWallets, activeWallet, walletAmount, displayInFiat, activeFiatWallet, getWalletsLoading } = useSelector(
    (state) => state.user
  );
  const [filteredWallets, setFilteredWallets] = useState(userWallets || []);
  const [nonZeroDisplay, setNonZeroDisplay] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    setFilteredWallets(userWallets);
  }, [userWallets, activeWallet]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCurrencyItem = (walletData) => {
    if (walletData) {
      setLocalStorage('currency', walletData);
      if (walletData) {
        dispatch(
          setDefaultCurrencyStart({
            isFiat: false,
            currencyId: walletData?.currency?.id,
            toggleModal: false,
          })
        );
        dispatch(updateWalletBalance(Number(walletData?.totalAmount).toFixed(9)));
        dispatch(updateActiveWallet(walletData));
      }
    }
    setAnchorEl(null);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value) {
      const wallets = userWallets
        ?.filter((wallet) => !nonZeroDisplay || wallet?.totalAmount > 0)
        ?.filter((wallet) => wallet.currency.code.toLowerCase().includes(searchTerm.toLowerCase()));
      setFilteredWallets(wallets);
    } else {
      setFilteredWallets(userWallets);
    }
  };

  const handleFiatChange = (e) => {
    dispatch(setDisplayInFiat({ checked: e?.target?.checked }));
    const localWallet = getLocalStorage('fiatCurrency');

    if (activeWallet && activeFiatWallet) {
      dispatch(updateCurrencyAmount({ displayInFiat: e?.target?.checked, activeWallet, activeFiatWallet }));
    }
    if (!localWallet && e?.target?.checked) {
      dispatch(toggleFiatModal());
    }
  };

  const handleNonZeroDisplay = (e) => {
    const wallets = userWallets
      ?.filter((wallet) => !e?.target?.checked || wallet?.totalAmount > 0)
      ?.filter((wallet) => wallet.currency.code.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredWallets(wallets);

    setNonZeroDisplay(e?.target?.checked);
  };

  return (
    <>
      {!getWalletsLoading ? (
        <CustomSkewMainDarkButton className="active-currency-wrapper" onClick={handleClick}>
          {activeWallet?.currency?.currencyImageUrl ? (
            <img alt="" src={activeWallet?.currency?.currencyImageUrl} style={{ marginRight: '8px' }} />
          ) : (
            <BitcoinIcon />
          )}
          {displayInFiat
            ? `${CURRENCY_SYMBOL[ activeFiatWallet?.currency?.code ] || ''} ${Number(formatCurrency(walletAmount)).toFixed(2)}`
            : formatCurrency(walletAmount)}
        </CustomSkewMainDarkButton>
      ) : null}
      <WalletDropdownWrapper
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleCurrencyItem(null)}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {/* <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'basic-button',
          }}
        > */}
        <MenuItem
          className="search-wrapper"
          onKeyDown={(e) => e.stopPropagation()}
          disableRipple
          focusRipple={false}
          centerRipple={false}
          sx={{ padding: '0' }}
        >
          <CustomTextField
            placeholder="Search"
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </MenuItem>
        {filteredWallets?.map((wallet) => {
          const amount = convertCurrency({
            displayInFiat,
            activeWallet: wallet,
            activeFiatWallet,
            amount: Number(wallet?.totalAmount),
          });
          return (
            <MenuItem
              key={wallet?.currency?.code}
              onKeyDown={(e) => e.stopPropagation()}
              divider
              onClick={() => handleCurrencyItem(wallet)}
              value={wallet?.currency?.code}
            >
              <Box className="currency-wrapper">
                <Typography className="currency-detail">
                  {wallet?.currency?.currencyImageUrl ? (
                    <img src={wallet?.currency?.currencyImageUrl} style={{ marginRight: '10px' }} alt="currency-icon" />
                  ) : (
                    <BitcoinIcon />
                  )}
                  {/* <BitcoinIcon /> */}
                  {wallet?.currency?.code}
                </Typography>
                <Typography className="currency-amount">
                  {displayInFiat
                    ? `${CURRENCY_SYMBOL[ activeFiatWallet?.currency?.code ] || ''} ${Number(formatCurrency(amount)).toFixed(2)}`
                    : formatCurrency(amount)}
                </Typography>
              </Box>
            </MenuItem>
          );
        })}
        <Box className="fiat-radio-wrapper">
          <Typography>Display In Fiat</Typography>
          <CustomSwitch onChange={handleFiatChange} checked={displayInFiat} />
        </Box>
        <Box className="fiat-radio-wrapper">
          <Typography>Hide Zero Balances</Typography>
          <CustomSwitch onChange={handleNonZeroDisplay} />
        </Box>
      </WalletDropdownWrapper>
    </>
  );
};

export default Wallet;
