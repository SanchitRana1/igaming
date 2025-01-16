import React, { forwardRef } from 'react';
import { useTheme } from '@emotion/react';
import { Box, DialogContent, IconButton, Slide } from '@mui/material';
import CustomDialogWrapper from './style';
import { CloseXIcon } from '../../../assets/icons';

// eslint-disable-next-line react/jsx-props-no-spreading
const Transition = forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);

const CustomDialog = (props) => {
  const theme = useTheme();

  const { dialogOpen, handleDialogClose, title, children, fullWidth, maxWidth, fullScreen, PaperComponent, scroll } =
    props;

  return (
    <CustomDialogWrapper
      theme={theme}
      title={title}
      open={dialogOpen}
      onClose={handleDialogClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      fullScreen={fullScreen}
      TransitionComponent={Transition}
      PaperComponent={PaperComponent}
      scroll={scroll}
    >
      {handleDialogClose ? (
        <IconButton className="dialog-close-btn" aria-label="close" onClick={handleDialogClose}>
          <CloseXIcon />
        </IconButton>
      ) : null}
      <DialogContent>
        <Box className="content-wrap">{children}</Box>
      </DialogContent>
    </CustomDialogWrapper>
  );
};

export default CustomDialog;
