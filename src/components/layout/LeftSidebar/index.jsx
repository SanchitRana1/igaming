import React from 'react';
import { Box, Divider, IconButton, useMediaQuery } from '@mui/material';
import { LeftSidebarWrapper } from './style';
import SidebarList from './SidebarList';
import { ToggleMenuIcon } from '../../../assets/icons';

const LeftSidebar = ({ isSidebarToggle, toggleActive }) => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));

  return isDesktop ? (
    <LeftSidebarWrapper>
      <Box className={`side-navbar-wrap ${ isSidebarToggle ? 'side-navbar-expand' : '' }`}>
        <Box className="toggle-btn-box">
          <IconButton className="toggle-btn" onClick={toggleActive}>
            <ToggleMenuIcon />
          </IconButton>
        </Box>

        <Divider />

        <SidebarList />
      </Box>
    </LeftSidebarWrapper>
  ) : null;
};

export default LeftSidebar;
