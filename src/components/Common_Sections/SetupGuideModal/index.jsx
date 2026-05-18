import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import SetupGuideModalWrapper from './style';

const SetupGuideModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CustomButton onClick={() => setOpen(true)}>Open iOS Setup Guide</CustomButton>

      <CustomModalDialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="xs"
        dialogTitleContent="iOS Setup Guide"
        customModalDialog="setup-guide-modal-dialog"
      >
        <SetupGuideModalWrapper>
          <Box component="ol">
            <Box component="li">
              Open the website in Safari.
              <Typography component="span" className="sub-text">
                Launch Safari from your iPhone’s home screen and open the website.
              </Typography>
            </Box>
            <Box component="li">
              Tap the Share icon.
              <Typography component="span" className="sub-text">
                In Safari, navigate to Betski.com , then tap the Share button.
              </Typography>
            </Box>
            <Box component="li">
              Select “Add to Home Screen.”
              <Typography component="span" className="sub-text">
                From the menu, choose Add to Home Screen. (If you don’t see it immediately, swipe left to locate the
                option.)
              </Typography>
            </Box>
          </Box>

          <Box className="video-guide-box" />
        </SetupGuideModalWrapper>
      </CustomModalDialog>
    </>
  );
};

export default SetupGuideModal;
