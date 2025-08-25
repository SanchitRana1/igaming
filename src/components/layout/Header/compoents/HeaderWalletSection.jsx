import React, { useState, useEffect, useRef } from 'react';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { Box, CircularProgress, InputAdornment, MenuItem, Typography, useMediaQuery, useTheme } from '@mui/material';
import useWalletHooks from '../hooks/useHeaderWallet';
import CustomTextField from '../../../Common_UI/CustomTextField/CustomTextField';
import { formatCurrency } from '../../../../helpers/helper';
import CustomMenu from '../../../Common_UI/CustomMenu/CustomMenu';
import SearchIcon from '../../../../assets/icons/Search';
import ChevronDownIcon from '../../../../assets/icons/Chevron-Down';
import WalletIcon from '../../../../assets/icons/Wallet';

const HeaderWalletSection = ({ onDepositClick }) => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const {
    activeWallet,
    getWalletsLoading,
    displayInFiat,
    filteredWallets,
    handleCurrencyItem,
    handleSearchChange,
    handleFiatChange,
    searchTerm,
    fiatCurrencyDataLoading,
    formattedFiatCurrencyData,
  } = useWalletHooks();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const walletAmountRef = useRef(null);
  const [isWideAmount, setIsWideAmount] = useState(false);

  useEffect(() => {
    if (walletAmountRef.current) {
      const width = walletAmountRef.current.offsetWidth;
      setIsWideAmount(width > 56);
    }
  }, [activeWallet, displayInFiat]);

  return (
    <Box className="header-wallet-wrap">
      {!getWalletsLoading && (
        <Box className="wallet-dropdown-box">
          <CustomButton
            buttonType="tertiary"
            className="wallet-dropdown-btn active-currency-wrapper"
            onClick={handleClick}
            startIcon={
              activeWallet?.Currency?.symbol ? (
                <img alt="" src={activeWallet?.Currency?.symbol} />
              ) : (
                <img alt="" src="/assets/images/stock-images/dollar-yellow.webp" />
              )
            }
          >
            <Typography
              component="span"
              className={`wallet-amount ${isWideAmount ? 'text-ellipsis' : ''}`}
              ref={walletAmountRef}
              onClick={handleClick}
            >
              {/* {displayInFiat
                ? `$ ${Number(formatCurrency((activeWallet?.totalAmount || 0) / (activeWallet?.Currency?.exchangeRate || 1))).toFixed(2)}`
                : formatCurrency(activeWallet?.totalAmount)} */}
              {displayInFiat ? (
                fiatCurrencyDataLoading ? (
                  <CircularProgress size={16} sx={{ color: '#fff' }} />
                ) : (
                  (() => {
                    const code = activeWallet?.Currency?.code;
                    const rate = formattedFiatCurrencyData?.[code] || 0;
                    const amount = parseFloat(activeWallet?.totalAmount || '0');
                    const converted = amount * rate;
                    return `$ ${converted.toFixed(2)}`;
                  })()
                )
              ) : (
                formatCurrency(activeWallet?.totalAmount)
              )}
            </Typography>
            <ChevronDownIcon className="dropdown-icon" />
          </CustomButton>

          {isMobileScreen && (
            <CustomButton buttonType="secondary" onClick={onDepositClick} className="mobile-wallet-btn">
              <WalletIcon />
            </CustomButton>
          )}

          <CustomMenu
            id="customized-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{ 'aria-labelledby': 'common-menu-button' }}
            transformOrigin={{ horizontal: 'left', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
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
              {filteredWallets?.map((filteredWallet) => {
                const wallet = filteredWallet?.id === activeWallet?.id ? activeWallet : filteredWallet;
                // const amount = displayInFiat
                //   ? `$ ${Number(formatCurrency((wallet?.totalAmount || 0) / (wallet?.Currency?.exchangeRate || 1))).toFixed(2)}`
                //   : Number(formatCurrency(wallet?.totalAmount || 0)).toFixed(8);
                let amount;
                // if (displayInFiat) {
                //   const code = wallet?.Currency?.code;
                //   const rate = formattedFiatCurrencyData?.[code] || 0;
                //   const rawAmount = parseFloat(wallet?.totalAmount || "0");
                //   const converted = rate ? rawAmount * rate : 0;
                //   amount = `$ ${converted.toFixed(2)}`;
                // } else {
                //   amount = Number(formatCurrency(wallet?.totalAmount || 0)).toFixed(8);
                // }
                if (displayInFiat) {
                  if (fiatCurrencyDataLoading) {
                    amount = <CircularProgress size={14} thickness={4} sx={{ ml: 1 }} />;
                  } else {
                    const code = wallet?.Currency?.code;
                    const rate = formattedFiatCurrencyData?.[code] || 0;
                    const rawAmount = parseFloat(wallet?.totalAmount || '0');
                    const converted = rate ? rawAmount * rate : 0;
                    amount = `$ ${converted.toFixed(2)}`;
                  }
                } else {
                  amount = Number(formatCurrency(wallet?.totalAmount || 0)).toFixed(8);
                }
                return (
                  <MenuItem
                    key={wallet?.Currency?.code}
                    onKeyDown={(e) => e.stopPropagation()}
                    divider
                    onClick={() => {
                      handleCurrencyItem(wallet);
                      handleClose();
                    }}
                    value={wallet?.Currency?.code}
                    className="currency-item"
                  >
                    <Box display="flex" gap={0.5} width="100%">
                      <Box className="icon-box">
                        {wallet?.Currency?.symbol ? (
                          <img src={wallet?.Currency?.symbol} alt="currency-icon" />
                        ) : (
                          <img alt="" src="/assets/images/stock-images/dollar-yellow.webp" />
                        )}
                      </Box>
                      <Typography className="currency-name">{wallet?.Currency?.code}</Typography>
                      <Typography ml="auto">{amount}</Typography>
                    </Box>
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
                switchChecked={!!displayInFiat}
              />
            </Box>
          </CustomMenu>
        </Box>
      )}

      {!isMobileScreen && (
        <CustomButton buttonType="primary" onClick={onDepositClick}>
          Wallet
        </CustomButton>
      )}
    </Box>
  );
};

export default HeaderWalletSection;
