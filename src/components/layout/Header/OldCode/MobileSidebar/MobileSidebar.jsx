import React, { useCallback, useState } from 'react';
import { Box, IconButton } from '@mui/material';
import MobileSidebarWrapper from './style';
import SidebarList from '../../LeftSidebar/SidebarList';
import { HamburgerIcon } from '../../../../assets/icons';
import SearchField from '../SearchFIeld';
import BtnWrapper from '../BtnWrapper';
import CustomDrawer from '../../../common-ui/CustomDrawer/CustomDrawer';

const MobileSidebar = () => {
  const [ drawerOpen, setDrawerOpen ] = useState(false);

  const toggleDrawer = useCallback(() => {
    setDrawerOpen(!drawerOpen);
  }, [ drawerOpen ]);

  return (
    <MobileSidebarWrapper>
      <Box>
        <IconButton className="mobile-toggle-btn" onClick={toggleDrawer}>
          <HamburgerIcon />
        </IconButton>
        <CustomDrawer anchor="right" open={drawerOpen} onClose={toggleDrawer}>
          <Box className="drawer-wrap">
            <BtnWrapper toggleDrawer={toggleDrawer} />
            <SearchField />
            <SidebarList toggleDrawer={toggleDrawer} />
          </Box>
        </CustomDrawer>
      </Box>
    </MobileSidebarWrapper>
  );
};

export default MobileSidebar;
