import React from 'react';
import './HeaderStyle.scss';
import { Avatar, Badge } from '@mui/material';
import CustomMenuDropdown from '../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import BellIcon from '../../../assets/icons/Bell'
import ChatIcon from '../../../assets/icons/Chat'
import headerContent from './constant';

const HeaderProfileSection = () => {
  const handleMenuClick = () => {
    // console.log(`${menuItem} clicked`);
  };

  return (
    <div className="header-profile-wrap">
      <CustomButtonIcon>
        <Badge variant="dot">
          <BellIcon />
        </Badge>
      </CustomButtonIcon>
      <CustomButtonIcon>
        <ChatIcon />
      </CustomButtonIcon>

      <div className="profile-dropdown-box">
        <CustomMenuDropdown
          buttonMode="customButtonIcon"
          buttonContent={<Avatar src={headerContent.profileImg} alt="Profile" />}
          menuItems={[ 'Profile', 'My account', 'Logout' ]}
          onMenuItemClick={handleMenuClick}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        />
      </div>
    </div>
  );
};

export default HeaderProfileSection;
