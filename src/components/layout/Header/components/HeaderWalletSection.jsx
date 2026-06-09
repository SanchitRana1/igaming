import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import { Box, CircularProgress, InputAdornment, MenuItem, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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
import { getBonusWageringTransactionStart } from '../../../../redux-saga/transactions/transactions.redux';
import CustomTooltip from '../../../Common_UI/CustomTooltip';
import InfoIcon from '../../../../assets/icons/Info';
import { PendingRolloverTooltipWrapper } from '../style';

// eslint-disable-next-line no-unused-vars
const HeaderWalletSection = ({ onDepositClick, handleRefundClick, handleVipLevelUpClick }) => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { provider } = useParams();
  const isPlayingSoftswiss = provider === 'softswiss';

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
    bonusWallet,
    freeBetWallet,
    getDisplayAmount,
  } = useWalletHooks();

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const [selectedTab, setSelectedTab] = useState(0);
  const { t } = useTranslation();

  const capitalizeFirstLetter = (str) => (str ? str[0].toUpperCase() + str.slice(1) : '');

  const dispatch = useDispatch();
  const { userTransactionData, userTransactionLoading } = useSelector((state) => state.transaction);
  const pendingRollovers = userTransactionData?.transactionList || [];
  const loadingRollovers = userTransactionLoading;

  useEffect(() => {
    if (open) {
      dispatch(getBonusWageringTransactionStart({ rollover: 1 }));
    }
  }, [open, dispatch]);

  const tooltipContent = (
    <PendingRolloverTooltipWrapper>
      <Typography variant="body2" className="tooltip-title">
        {t('pendingRolloverBalance')}
      </Typography>
      {loadingRollovers ? (
        <CircularProgress size={16} className="tooltip-loader" />
      ) : pendingRollovers?.length > 0 ? (
        pendingRollovers.map((item, idx) => {
          const toWager = parseFloat(item?.amountToWager || 0);
          const wagered = parseFloat(item?.wageredAmount || 0);
          const pendingVal = Math.max(0, toWager - wagered);
          return (
            <Box key={idx} className="tooltip-row">
              <Typography variant="caption" className="tooltip-row-label">
                {capitalizeFirstLetter(item?.bonusType)}
              </Typography>
              <Typography variant="caption" className="tooltip-row-value">
                ${pendingVal.toFixed(2)}
              </Typography>
            </Box>
          );
        })
      ) : (
        <Typography variant="caption" className="tooltip-empty">
          {t('noPendingRollover')}
        </Typography>
      )}
    </PendingRolloverTooltipWrapper>
  );

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const walletAmountRef = useRef(null);
  const [isWideAmount, setIsWideAmount] = useState(false);
  const tabs = [
    {
      label: t('Crypto'),
      icon: <CryptoIcon />,
      value: 0,
    },
    {
      label: t('Fiat'),
      icon: <FiatIcon />,
      value: 1,
    },
  ];
  useEffect(() => {
    if (walletAmountRef.current) {
      const width = walletAmountRef.current.offsetWidth;
      setIsWideAmount(width > 56);
    }
  }, [activeWallet, displayInFiat]);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };
  const renderWalletList = (walletType) => (
    <>
      <Box className="list-box">
        {filteredWallets
          ?.filter((walletInfo) => {
            const code = (walletInfo?.Currency?.code || '').toUpperCase();
            if (walletInfo?.Currency?.type === walletType && walletType === 'fiat') {
              return code !== 'BONUS' && code !== 'FREE_BET';
            }
            return walletInfo?.Currency?.type === walletType;
          })
          ?.map((walletData) => {
            const wallet = walletData?.id === activeWallet?.id ? activeWallet : walletData;
            const code = wallet?.Currency?.code;
            const rawAmount = parseFloat(wallet?.amount || '0');

            let amount;

            if (displayInFiat) {
              if (fiatCurrencyDataLoading) {
                amount = <CircularProgress size={14} thickness={4} sx={{ ml: 1 }} />;
              } else {
                const rate = formattedFiatCurrencyData?.[code] || 0;
                const converted = rate ? rawAmount * rate : 0;
                amount = `$ ${converted.toFixed(2)}`;
              }
            } else {
              amount = Number(formatCurrency(rawAmount)).toFixed(8);
            }

            return (
              <MenuItem
                key={code}
                onKeyDown={(e) => e.stopPropagation()}
                divider
                onClick={() => {
                  handleCurrencyItem(wallet);
                  handleClose();
                }}
                value={code}
                className="currency-item"
              >
                <Box display="flex" gap={0.5} width="100%">
                  <Box className="icon-box">
                    <img
                      src={wallet?.Currency?.symbol || '/assets/images/stock-images/dollar-yellow.svg'}
                      alt="currency-icon"
                    />
                  </Box>
                  <Typography className="currency-name">{wallet?.Currency?.code}</Typography>
                  <Typography ml="auto">{amount}</Typography>
                </Box>
              </MenuItem>
            );
          })}
      </Box>
      <Box className="bottom-box">
        <>
          <Box
            className="bonus-balance-box"
            sx={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (bonusWallet) {
                handleCurrencyItem(bonusWallet);
                handleClose();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && bonusWallet) {
                handleCurrencyItem(bonusWallet);
                handleClose();
              }
            }}
          >
            <Typography className="label-text">{t('BonusBalance')}</Typography>
            <CustomTooltip title={tooltipContent} placement="right" arrow>
              <Box
                className="info-icon-box"
                onClick={(e) => {
                  e.stopPropagation();
                }}
                onKeyDown={(e) => {
                  e.stopPropagation();
                }}
              >
                <InfoIcon className="info-icon" />
              </Box>
            </CustomTooltip>
            <Typography ml="auto">$ {getDisplayAmount(bonusWallet)}</Typography>
          </Box>
          <Box
            className="bonus-balance-box"
            sx={{ cursor: 'pointer' }}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (freeBetWallet) {
                handleCurrencyItem(freeBetWallet);
                handleClose();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && freeBetWallet) {
                handleCurrencyItem(freeBetWallet);
                handleClose();
              }
            }}
          >
            <Typography className="label-text">{t('FreeBetBalance')}</Typography>
            <Typography ml="auto">$ {getDisplayAmount(freeBetWallet)}</Typography>
          </Box>
        </>
        {walletType === 'crypto' && (
          <CustomTextField
            inputType="switchField"
            switchLabel={t('DisplayInFiat')}
            labelPlacement="start"
            onChange={handleFiatChange}
            switchChecked={!!displayInFiat}
          />
        )}
      </Box>
    </>
  );

  const tabPanels = [
    {
      value: 0,
      content: renderWalletList('crypto'),
    },
    {
      value: 1,
      content: renderWalletList('fiat'),
    },
  ];

  return (
    <Box className="header-wallet-wrap">
      {!getWalletsLoading && (
        <Box className="wallet-dropdown-box">
          {isPlayingSoftswiss ? (
            <CustomButton
              buttonType="tertiary"
              startIcon={
                activeWallet?.Currency?.symbol ? (
                  <img alt="" src={activeWallet?.Currency?.symbol} />
                ) : (
                  <img alt="" src="/assets/images/stock-images/dollar-yellow.svg" />
                )
              }
            >
              <Typography component="span" sx={{ fontWeight: 'bold' }}>
                {' '}
                In Game Play
              </Typography>
            </CustomButton>
          ) : (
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
                      const amount = parseFloat(activeWallet?.amount || '0');
                      const converted = amount * rate;
                      return `$ ${converted.toFixed(2)}`;
                    })()
                  )
                ) : (
                  formatCurrency(activeWallet?.amount)
                )}
              </Typography>
              <ChevronDownIcon className="dropdown-icon" />
            </CustomButton>
          )}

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
                placeholder={t('Search')}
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
          {t('wallet')}
        </CustomButton>
      )}
    </Box>
  );
};

export default HeaderWalletSection;
