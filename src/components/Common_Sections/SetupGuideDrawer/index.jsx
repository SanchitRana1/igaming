import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomDrawer from '../../Common_UI/CustomDrawer/CustomDrawer';
import SetupGuideDrawerWrapper from './style';
import useIosInstallPrompt from '../../PwaInstallPrompt/useIosInstallPrompt';

const SetupGuideDrawer = () => {
  const [iosInstallPrompt, handleIOSInstallDeclined] = useIosInstallPrompt();

  if (!iosInstallPrompt) return null;

  const handleClose = () => {
    handleIOSInstallDeclined();
  };

  return (
    <>
      <CustomButton>Open iOS Setup Guide</CustomButton>

      <CustomDrawer open onClose={handleClose} drawerTitleContent="iOS Setup Guide" className="setup-guide-drawer">
        <SetupGuideDrawerWrapper>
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
                In Safari, navigate to BC.GAME, then tap the Share button.
              </Typography>
            </Box>

            <Box component="li">
              Select “Add to Home Screen.”
              <Typography component="span" className="sub-text">
                From the menu, choose Add to Home Screen.
              </Typography>
            </Box>
          </Box>

          <Box className="video-guide-box" />
        </SetupGuideDrawerWrapper>
      </CustomDrawer>
    </>
  );
};

export default SetupGuideDrawer;
