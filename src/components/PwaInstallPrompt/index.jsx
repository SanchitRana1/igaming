/* eslint-disable react/button-has-type */
import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomModalDialog from '@component/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import AuthFormWrapper from '../../pages/Auth/style';
import useIosInstallPrompt from './useIosInstallPrompt';

const PwaInstallPrompt = () => {
  const [iosInstallPrompt, handleIOSInstallDeclined] = useIosInstallPrompt();

  if (!iosInstallPrompt) return null;

  const handleClose = () => {
    handleIOSInstallDeclined();
  };

  return (
    <CustomModalDialog
      open
      onClose={handleClose}
      fullWidth
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          iOS Setup Guide
        </Typography>
      }
    >
      <AuthFormWrapper>
        <Box className="auth-form-box pwa-install-box">
          {/* Step 1 */}
          <Box className="text-box">
            <Typography variant="h6" className="title-text">
              1. Open the website in Safari.
            </Typography>
            <Typography variant="body1" className="para-text">
              Launch Safari on your iPhone and open our website.
            </Typography>
          </Box>

          {/* Step 2 */}
          <Box className="text-box">
            <Typography variant="h6" className="title-text">
              2. Tap the Share icon.
            </Typography>
            <Typography variant="body1" className="para-text">
              Tap the Share button in Safari.
            </Typography>
          </Box>

          {/* Step 3 */}
          <Box className="text-box">
            <Typography variant="h6" className="title-text">
              3. Select “Add to Home Screen.”
            </Typography>
            <Typography variant="body1" className="para-text">
              Choose Add to Home Screen from the menu.
            </Typography>
          </Box>

          {/* Media section */}
          <Box className="pwa-media-box">
            <button className="play-btn">▶</button>
          </Box>

          {/* Close Button */}
          <Box className="btn-box">
            <CustomButton buttonType="primary" fullWidth onClick={handleClose}>
              OK
            </CustomButton>
          </Box>
        </Box>
      </AuthFormWrapper>
    </CustomModalDialog>
  );
};

export default PwaInstallPrompt;
