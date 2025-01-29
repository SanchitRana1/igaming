import React from 'react';
import '../HeaderStyle.scss';
import { Avatar, Badge } from '@mui/material';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import BellIcon from '../../../../assets/icons/Bell';
import ChatIcon from '../../../../assets/icons/Chat';
import headerContent from '../constant';
import useAuthHooks from '../hooks/useAuthHooks';

const HeaderProfileSection = () => {
  const { renderProfileMenuList } = useAuthHooks();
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
          menuItems={renderProfileMenuList}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        />
      </div>
    </div>
  );
};

export default HeaderProfileSection;
