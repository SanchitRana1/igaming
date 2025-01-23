import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import { MyAccountWrapper } from './style';
import UserDetail from './UserDetail';
import NavTabs from './NavTabs';
import ProfilePicture from './ProfilePicture';

const Account = () => (
  <MyAccountWrapper>
    <Box className="basic-details-wrap">
      <Box className="basic-details-box">
        <ProfilePicture />
        <UserDetail />
      </Box>
    </Box>
    <NavTabs />
    <Outlet />
  </MyAccountWrapper>
);

export default Account;
