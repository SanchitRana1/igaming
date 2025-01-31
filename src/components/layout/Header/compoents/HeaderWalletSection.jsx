import React from 'react';
import '../HeaderStyle.scss';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import headerContent, { walletMenuList } from '../constant';

const HeaderWalletSection = () => {
  console.log('');

  return (
    <div className="header-wallet-wrap">
      <div className="wallet-dropdown-box">
        <CustomMenuDropdown
          buttonMode="customButton"
          buttonType="tertiary"
          startIcon={<img src={headerContent.currencyIcon} alt="Icon" />}
          buttonContent="$0.00"
          menuItems={walletMenuList()}
          transformOrigin={{ horizontal: 'center', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
        />
      </div>

      <CustomButton buttonType="primary">Wallet</CustomButton>
    </div>
  );
};

export default HeaderWalletSection;
