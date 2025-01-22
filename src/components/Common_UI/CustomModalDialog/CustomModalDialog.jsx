import React from 'react';
import './CustomModalDialogStyle.scss';
import { Box, Dialog, DialogContent, DialogTitle } from '@mui/material';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';

const CustomModalDialog = ({ onClose, selectedValue, open, fullWidth, maxWidth, dialogTitleContent, children, dialogAuthBgImage, customModalDialog }) => {
  const handleClose = () => {
    if (onClose) {
      onClose(selectedValue);
    }
  };

  return (
    <Dialog onClose={handleClose} open={open} fullWidth={fullWidth} maxWidth={maxWidth} className={`custom-modal-dialog ${customModalDialog || ""}`}>
      <CustomButtonIcon className="close-btn" onClick={handleClose}>
        <CloseXIcon />
      </CustomButtonIcon>
      {dialogAuthBgImage && <Box className="dialog-auth-bg-img">{dialogAuthBgImage}</Box>}
      <Box className="dialog-content-wrap">
        {dialogTitleContent && <DialogTitle component="div">{dialogTitleContent}</DialogTitle>}
        <DialogContent>{children}</DialogContent>
      </Box>
    </Dialog>
  );
};

export default CustomModalDialog;
