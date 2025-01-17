import React from 'react';
import { Box, IconButton } from '@mui/material';
import DrawerWrapper from './style';
import { ToggleMenuIcon } from '../../../assets/icons';

const CustomDrawer = ({ anchor, children, open, onClose }) => (
  <DrawerWrapper anchor={anchor} open={open} onClose={onClose}>
    <Box className="close-btn-box">
      <IconButton className="mobile-toggle-btn" onClick={onClose}>
        <ToggleMenuIcon />
      </IconButton>
    </Box>
    {children}
  </DrawerWrapper>
);

export default CustomDrawer;
