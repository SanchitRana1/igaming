import React from 'react';
import CustomMenuDropdown from '@component/Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import currencyIcon from '@stock-images/currency-icon.webp';
import { useMediaQuery, useTheme } from '@mui/material';
import useAuthHooks from '../hooks/useAuthHooks';
import { walletMenuList } from '../constant';

const HeaderWalletSection = () => {
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { t, userData, handleOpen } = useAuthHooks();

  return (
    <div className="header-wallet-wrap">
      <div className="wallet-dropdown-box">
        <CustomMenuDropdown
          buttonMode="customButton"
          buttonType="tertiary"
          startIcon={<img src={currencyIcon} alt="Icon" />}
          buttonContent={userData?.Wallet?.amount}
          menuItems={walletMenuList()}
          transformOrigin={{ horizontal: 'center', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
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
