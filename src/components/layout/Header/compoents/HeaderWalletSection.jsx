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
import CustomTabs from '../../../Common_UI/CustomTabs/CustomTabs';
import CryptoIcon from '../../../../assets/icons/Crypto';
import FiatIcon from '../../../../assets/icons/Fiat';

const tabs = [
  {
    label: 'Crypto',
    icon: <CryptoIcon />,
    value: 0,
  },
  {
    label: 'Fiat',
    icon: <FiatIcon />,
    value: 1,
  },
];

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
  const [selectedTab, setSelectedTab] = useState(0);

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

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const tabPanels = [
    {
      value: 0,
      content: (
        <>
          <Box className="list-box">
            {filteredWallets?.map((filteredWallet) => {
              const wallet = filteredWallet?.id === activeWallet?.id ? activeWallet : filteredWallet;
              let amount;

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
                        <img alt="" src="/assets/images/stock-images/dollar-yellow.svg" />
                      )}
                    </Box>
                    <Typography className="currency-name">{wallet?.Currency?.code}</Typography>
                    <Typography ml="auto">{amount}</Typography>
                  </Box>
                </MenuItem>
              );
            })}
          </Box>

          <Box className="bottom-box">
            <Box className="bonus-balance-box">
              <Typography className="label-text">Bonus Balance</Typography>
              <Typography ml="auto">$500</Typography>
            </Box>

            <CustomTextField
              inputType="switchField"
              switchLabel="Display In Fiat"
              labelPlacement="start"
              onChange={handleFiatChange}
              switchChecked={!!displayInFiat}
            />
          </Box>
        </>
      ),
    },
    {
      value: 1,
      content: <>Fiat Content</>,
    },
  ];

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
                <img alt="" src="/assets/images/stock-images/dollar-yellow.svg" />
              )
            }
          >
            <Typography
              component="span"
              className={`wallet-amount ${isWideAmount ? 'text-ellipsis' : ''}`}
              ref={walletAmountRef}
              onClick={handleClick}
            >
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

            <CustomTabs
              tabs={tabs}
              tabPanels={tabPanels}
              useButtonTabs
              value={selectedTab}
              onChange={handleTabChange}
              scrollButtons={false}
              allowScrollButtonsMobile
              orientation="horizontal"
              variant="scrollable"
            />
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
