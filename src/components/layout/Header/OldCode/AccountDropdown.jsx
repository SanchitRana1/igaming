/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
import { Menu, MenuItem, Box, Button, Avatar, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { CaretDownIcon } from '../../../../assets/icons';
import { logoutStart } from '../../../../redux-saga/auth/auth.redux';

const AccountDropdown = ({ userData, toggleDrawer = null }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClose = (e) => {
    if (toggleDrawer) {
      toggleDrawer();
    }
    if (e.target.id === 'logout') {
      dispatch(logoutStart());
      setAnchorEl(null);
      return;
    }
    if (e.target.id === 'affiliate' || e.target.id === 'rewards') {
      navigate(`/${e.target.id}`);
      setAnchorEl(null);
      return;
    }
    if (e.target.id) {
      navigate(`/account/${e.target.id}`);
    }
    setAnchorEl(null);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <Box className="profile-menu-dropdown-box">
      <Button
        onClick={handleClick}
        className="profile-menu-btn"
        startIcon={
          userData?.imageUrl ? (
            <img src={userData?.imageUrl} alt="" className="profile-picture" />
          ) : (
            <Avatar alt={userData?.firstName} />
          )
        }
        endIcon={<CaretDownIcon />}
      >
        <Box className="text-box">
          <Typography variant="subtitle1" className="user-name">
            {`${userData?.firstName} ${userData?.lastName}`}
          </Typography>
          {/* <Typography variant="body1" className="subtitle-text">
          New Player
        </Typography> */}
        </Box>
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        className="profile-menu-dropdown"
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem id="profile" onClick={handleClose}>
          Profile
        </MenuItem>
        <MenuItem id="transactions" onClick={handleClose}>
          Transactions
        </MenuItem>
        <MenuItem id="rewards" onClick={handleClose}>
          Rewards
        </MenuItem>
        <MenuItem id="affiliate" onClick={handleClose}>
          Affiliate
        </MenuItem>
        <MenuItem id="settings" onClick={handleClose}>
          Settings
        </MenuItem>
        <MenuItem id="logout" onClick={handleClose}>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default AccountDropdown;
