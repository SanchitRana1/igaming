import React from 'react';
import './CustomModalDialogStyle.scss';
import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';

const CustomModalDialog = ({ onClose, selectedValue, open, fullWidth, maxWidth, dialogTitleContent, children }) => {
  const handleClose = () => {
    if (onClose) {
      onClose(selectedValue);
    }
  };

  return (
    <Dialog onClose={handleClose} open={open} fullWidth={fullWidth} maxWidth={maxWidth} className="custom-modal-dialog">
      <CustomButtonIcon className="close-btn" onClick={handleClose}>
        <CloseXIcon />
      </CustomButtonIcon>
      {dialogTitleContent && <DialogTitle component="div">{dialogTitleContent}</DialogTitle>}
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
};

export default CustomModalDialog;
