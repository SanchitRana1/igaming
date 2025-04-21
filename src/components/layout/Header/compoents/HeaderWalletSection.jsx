import React from 'react';
import CustomMenuDropdown from '@component/Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
// import currencyIcon from '@stock-images/currency-icon.webp';
import { useMediaQuery, useTheme } from '@mui/material';
import useWalletHooks from '../hooks/useHeaderWallet';
// import { walletMenuList } from '../constant';

const HeaderWalletSection = () => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const {
    t,
    currencyOptions,
    // modalContent,
    // // openAuthPopUp,
    // filteredWallets,
    handleOpen,
    // userData,
    // walletAmount,
    // displayInFiat,
    // getWalletsLoading,
    activeWallet,
    // activeFiatWallet,
    // handleCurrencyChange,
    // handleNonZeroDisplay,
    handleCurrencyItem,
    // handleSearchChange,
    // handleFiatChange,
  } = useWalletHooks();
  const currencyIcon = currencyOptions?.filter((info) => info.value === activeWallet?.Currency?.code) || 'ETH';
  return (
    <div className="header-wallet-wrap">
      <div className="wallet-dropdown-box">
        <CustomMenuDropdown
          buttonMode="customButton"
          buttonType="tertiary"
          startIcon={currencyIcon?.[0]?.icon && <img src={currencyIcon?.[0]?.icon} alt="Icon" />}
          buttonContent={activeWallet?.amount}
          menuItems={currencyOptions}
          transformOrigin={{ horizontal: 'center', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
          setSelectedItem={handleCurrencyItem}
        />
      </div>

      {isMobileScreen ? null : (
        <CustomButton buttonType="primary" onClick={() => handleOpen('Deposit')}>
          {t('wallet')}
        </CustomButton>
      )}
    </div>
  );
};

export default HeaderWalletSection;
