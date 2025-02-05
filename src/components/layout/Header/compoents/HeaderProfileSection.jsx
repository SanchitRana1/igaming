import React, { useEffect, useState } from 'react';
import { Avatar, Menu, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomMenuDropdown from '../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import BellIcon from '../../../../assets/icons/Bell';
import ChatIcon from '../../../../assets/icons/Chat';
import headerContent from '../constant';
import useAuthHooks from '../hooks/useAuthHooks';
import {
  getUpdateNotificationStart,
  getUserNotificationStart,
  setNotificationId,
} from '../../../../redux-saga/notifications/notifications.redux';

const HeaderProfileSection = () => {
  const { renderProfileMenuList } = useAuthHooks();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { notificationData } = useSelector((state) => state.notifications) || {};
  const notiArray = notificationData?.data || [];

  const handleClose = (menuItem) => {
    setAnchorEl(null);
    if (menuItem) {
      setSelectedItem?.(menuItem);
      // onMenuItemClick?.(menuItem);
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(
        getUserNotificationStart({
          page: 1,
          limit: 10,
        })
      );
    }
  }, [dispatch, isLoggedIn]);

  const handleNavigate = () => {
    navigate('/notifications');
    handleClose();
  };

  return (
    <div className="header-profile-wrap">
      {isLoggedIn ? (
        <>
          <CustomButtonIcon onClick={handleClick}>
            {/* <Badge variant="dot"> */}
            <BellIcon />
            {/* </Badge> */}
          </CustomButtonIcon>
          <Menu
            id="common-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={() => setAnchorEl(null)}
            MenuListProps={{
              'aria-labelledby': 'common-menu-button',
            }}
            transformOrigin={{ horizontal: 'left', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
            className={`custom-menu-dropdown ${''}`}
          >
            {notiArray &&
              notiArray.length &&
              notiArray?.map((menuItem, index) => (
                <MenuItem
                  key={menuItem?.notification_id || index}
                  onClick={() => {
                    // menuItem?.onClick();
                    // handleClose(menuItem);
                    if (!menuItem.is_read) {
                      dispatch(
                        getUpdateNotificationStart({
                          notificationId: menuItem?.notification_id,
                          isRead: true,
                        })
                      );
                    }
                    dispatch(
                      setNotificationId({
                        notificationId: menuItem?.notification_id,
                      })
                    );
                    navigate('/notifications');
                    handleClose();
                  }}
                  selected={selectedItem?.value === menuItem.value}
                >
                  <div
                    style={{ backgroundColor: !menuItem.is_read ? '#4d5fa3' : '' }}
                    key={menuItem?.notification_id || index}
                  >
                    <div>{menuItem.reference_type}</div>
                    <div>{menuItem.notification_message}</div>
                  </div>
                </MenuItem>
              ))}
            <MenuItem onClick={handleNavigate}>View All</MenuItem>
          </Menu>
        </>
      ) : null}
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
