import React from 'react';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { Box, InputAdornment, MenuItem, Typography, useMediaQuery, useTheme } from '@mui/material';
import useWalletHooks from '../hooks/useHeaderWallet';
// import { WalletDropdownWrapper } from '../style';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import { convertCurrency, formatCurrency } from '../../../../helpers/helper';
import { CURRENCY_SYMBOL } from '../../../../utils/constants';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';

const HeaderWalletSection = () => {
  const {
    activeWallet,
    getWalletsLoading,
    displayInFiat,
    filteredWallets,
    activeFiatWallet,
    handleClick,
    walletAmount,
    anchorEl,
    open,
    t,
    handleCurrencyItem,
    handleSearchChange,
    handleFiatChange,
    handleNonZeroDisplay,
    handleOpen,
    searchTerm,
  } = useWalletHooks();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Box className="header-wallet-wrap">
      {!getWalletsLoading ? (
        <CustomButton className="active-currency-wrapper" onClick={handleClick}>
          {activeWallet?.Currency?.symbol ? (
            <img alt="" src={activeWallet?.Currency?.symbol} style={{ marginRight: '8px' }} />
          ) : (
            // <BitcoinIcon />
            'BitcoinIcon'
          )}
          {displayInFiat
            ? `${CURRENCY_SYMBOL[activeFiatWallet?.Currency?.code] || ''} ${Number(formatCurrency(walletAmount)).toFixed(2)}`
            : formatCurrency(walletAmount)}
        </CustomButton>
      ) : null}

      <CustomMenu
        id="common-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleCurrencyItem(null)}
        onKeyDown={(e) => e.stopPropagation()}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        className="notification-dropdown-menu"
      >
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
              startAdornment: <InputAdornment position="start">{/* <SearchIcon /> */}</InputAdornment>,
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
              key={wallet?.Currency?.code}
              onKeyDown={(e) => e.stopPropagation()}
              divider
              onClick={() => handleCurrencyItem(wallet)}
              value={wallet?.Currency?.code}
            >
              <Box key={wallet?.Currency?.code} className={`notification-box `}>
                <Box className="icon-box">
                  {wallet?.Currency?.symbol ? (
                    <img src={wallet?.Currency?.symbol} style={{ marginRight: '10px' }} alt="currency-icon" />
                  ) : (
                    'BitcoinIcon'
                    // <BitcoinIcon />
                  )}
                </Box>
                <Typography className="currency-detail">{wallet?.Currency?.code}</Typography>
                <Typography>
                  {displayInFiat
                    ? `${CURRENCY_SYMBOL[activeFiatWallet?.Currency?.code] || ''} ${Number(formatCurrency(amount)).toFixed(2)}`
                    : formatCurrency(amount)}
                </Typography>
              </Box>
            </MenuItem>
          );
        })}
        <Box className="fiat-radio-wrapper">
          <Typography>Display In Fiat</Typography>
          <CustomButton buttonType="primary" value={displayInFiat} onClick={handleFiatChange} />
          {/* <CustomSwitch onChange={handleFiatChange} checked={displayInFiat} /> */}
        </Box>
        <Box className="fiat-radio-wrapper">
          <Typography>Hide Zero Balances</Typography>
          <CustomButton buttonType="primary" name="DisplayInFiat" onChange={handleNonZeroDisplay} />
        </Box>
      </CustomMenu>

      {!isMobileScreen && (
        <CustomButton buttonType="primary" onClick={() => handleOpen('DisplayInFiat')}>
          {t('wallet')}
        </CustomButton>
      )}
    </Box>
  );
};

export default HeaderWalletSection;
