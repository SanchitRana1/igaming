import React, { useState } from 'react';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { Box, InputAdornment, MenuItem, Typography, useMediaQuery, useTheme } from '@mui/material';
import useWalletHooks from '../hooks/useHeaderWallet';
// import { WalletDropdownWrapper } from '../style';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import { formatCurrency } from '../../../../helpers/helper';
// import { CURRENCY_SYMBOL } from '../../../../utils/constants';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import SearchIcon from '../../../../assets/icons/Search';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import { getLocalStorage } from '../../../../utils/storage';

const HeaderWalletSection = () => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const {
    activeWallet,
    getWalletsLoading,
    displayInFiat,
    filteredWallets,
    // activeFiatWallet,
    // walletAmount,
    // anchorEl,
    // open,
    // handleClick,
    t,
    handleCurrencyItem,
    handleSearchChange,
    handleFiatChange,
    handleNonZeroDisplay,
    handleOpen,
    searchTerm,
  } = useWalletHooks();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  console.log(getLocalStorage('displayInFiat'));

  return (
    <Box className="header-wallet-wrap">
      {!getWalletsLoading ? (
        <Box className="wallet-dropdown-box">
          <CustomButton
            buttonType="tertiary"
            className="active-currency-wrapper"
            onClick={handleClick}
            startIcon={
              activeWallet?.Currency?.symbol ? (
                <img alt="" src={activeWallet?.Currency?.symbol} />
              ) : (
                <img alt="" src="/assets/images/stock-images/currency-bitcoin-img.webp" />
              )
            }
          >
            {displayInFiat || getLocalStorage('displayInFiat')
              ? `$ ${Number(formatCurrency((activeWallet?.totalAmount || 0) / (activeWallet?.Currency?.exchangeRate || 1))).toFixed(2)}`
              : formatCurrency(activeWallet?.totalAmount)}
            <ChevronDownIcon className="dropdown-icon" />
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
            classCustomMenu="wallet-dropdown-menu"
          >
            <Box className="currency-search-box">
              <CustomTextField
                inputType="textField"
                placeholder="Search"
                value={searchTerm}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Box className="icon-box">
                        <SearchIcon />
                      </Box>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Box className="list-box">
              {filteredWallets?.map((wallet) => {
                // const amount = convertCurrency({
                //   displayInFiat,
                //   activeWallet: wallet,
                //   activeFiatWallet,
                //   amount: Number(wallet?.totalAmount),
                // });
                const amount =
                  displayInFiat || getLocalStorage('displayInFiat')
                    ? `$ ${Number(formatCurrency((wallet?.totalAmount || 0) / (wallet?.Currency?.exchangeRate || 1))).toFixed(2)}`
                    : Number(formatCurrency(wallet?.totalAmount || 0)).toFixed(2);
                return (
                  <MenuItem
                    key={wallet?.Currency?.code}
                    onKeyDown={(e) => e.stopPropagation()}
                    divider
                    onClick={() => handleCurrencyItem(wallet)}
                    value={wallet?.Currency?.code}
                    className="currency-item"
                  >
                    <React.Fragment key={wallet?.Currency?.code} className="">
                      <Box className="icon-box">
                        {wallet?.Currency?.symbol ? (
                          <img src={wallet?.Currency?.symbol} alt="currency-icon" />
                        ) : (
                          <img alt="" src="/assets/images/stock-images/currency-bitcoin-img.webp" />
                        )}
                      </Box>
                      <Typography className="currency-detail">{wallet?.Currency?.code}</Typography>
                      <Typography>{amount}</Typography>
                    </React.Fragment>
                  </MenuItem>
                );
              })}
            </Box>

            <Box className="fiat-radio-box">
              <CustomTextField
                inputType="switchField"
                switchLabel="Display In Fiat"
                labelPlacement="start"
                onChange={handleFiatChange}
                switchChecked={getLocalStorage('displayInFiat') || displayInFiat}
              />

              <CustomTextField
                inputType="switchField"
                switchLabel="Hide Zero Balances"
                labelPlacement="start"
                onChange={handleNonZeroDisplay}
                name="DisplayInFiat"
              />
            </Box>
          </CustomMenu>
        </Box>
      ) : null}

      {!isMobileScreen && (
        <CustomButton buttonType="primary" onClick={() => handleOpen('Deposit')}>
          {t('wallet')}
        </CustomButton>
      )}
    </Box>
  );
};

export default HeaderWalletSection;
