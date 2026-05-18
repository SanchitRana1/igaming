import React from 'react';
import { Box, DialogContent, DialogTitle, Slide, useMediaQuery, useTheme } from '@mui/material';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';
import ModalDialog from './style';

const Transition = React.forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);

const CustomModalDialog = ({
  onClose,
  selectedValue,
  open,
  fullWidth,
  maxWidth,
  dialogTitleContent,
  children,
  dialogAuthBgImage,
  customModalDialog,
  hideCloseButton,
  isWaitlist,
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    if (onClose) {
      onClose(selectedValue);
    }
  };

  return (
    <ModalDialog
      onClose={handleClose}
      open={open}
      fullScreen={fullScreen}
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      TransitionComponent={Transition}
      className={`custom-modal-dialog ${customModalDialog || ''}`}
      isWaitlist={isWaitlist}
    >
      {!hideCloseButton && (
        <CustomButtonIcon className="close-btn" onClick={handleClose}>
          <CloseXIcon />
        </CustomButtonIcon>
      )}
      {dialogAuthBgImage && <Box className="dialog-auth-bg-img">{dialogAuthBgImage}</Box>}
      <Box className="dialog-content-wrap">
        {dialogTitleContent && <DialogTitle component="div">{dialogTitleContent}</DialogTitle>}
        <DialogContent>{children}</DialogContent>
      </Box>
    </ModalDialog>
  );
};

export default CustomModalDialog;
