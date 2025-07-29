import React from 'react';
import { Box, DialogContent, DialogTitle, Slide, useMediaQuery, useTheme } from '@mui/material';
import CustomButtonIcon from '../CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../assets/icons/Close-X';
import ModalDialog from './style';
import checklistLogo from '../../../../public/assets/images/svg-images/checklistBet.svg';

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
  betsModal,
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    if (onClose) {
      onClose(selectedValue);
    }
  };

  const dialogTitleClass = betsModal ? 'dialog-title-content' : '';
  return (
    <ModalDialog
      onClose={handleClose}
      open={open}
      fullScreen={fullScreen}
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      TransitionComponent={Transition}
      className={`custom-modal-dialog ${customModalDialog || ''}`}
    >
      <CustomButtonIcon className="close-btn" onClick={handleClose}>
        <CloseXIcon />
      </CustomButtonIcon>
      {dialogAuthBgImage && <Box className="dialog-auth-bg-img">{dialogAuthBgImage}</Box>}
      <Box className="dialog-content-wrap">
        {/* to be edited */}
        {dialogTitleContent && (
          <DialogTitle component="div" className={dialogTitleClass}>
            {betsModal && <img src={checklistLogo} alt="checklistLogo" style={{ width: '25px' }} />}
            {dialogTitleContent}
          </DialogTitle>
        )}
        <DialogContent>{children}</DialogContent>
      </Box>
    </ModalDialog>
  );
};

export default CustomModalDialog;
