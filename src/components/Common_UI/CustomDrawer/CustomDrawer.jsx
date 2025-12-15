import React from 'react';
import { Box } from '@mui/material';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';
import DrawerWrapper from './style';

const CustomDrawer = ({
  open = false,
  onClose = () => {},
  anchor = 'bottom',
  hideCloseButton = false,
  drawerTitleContent,
  children,
  className = '',
}) => {
  const handleClose = () => {
    onClose();
  };

  return (
    <DrawerWrapper open={open} onClose={handleClose} anchor={anchor} className={`custom-drawer-wrapper ${className}`}>
      {!hideCloseButton && (
        <CustomButtonIcon className="close-btn" onClick={handleClose}>
          <CloseXIcon />
        </CustomButtonIcon>
      )}

      {drawerTitleContent && <Box className="drawer-header">{drawerTitleContent}</Box>}

      <Box className="drawer-body">{children}</Box>
    </DrawerWrapper>
  );
};

export default CustomDrawer;
