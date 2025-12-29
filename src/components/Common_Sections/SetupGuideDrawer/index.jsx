import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomDrawer from '../../Common_UI/CustomDrawer/CustomDrawer';
import CloseXIcon from '../../../assets/icons/Close-X';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import { SetupGuideDrawerWrapper, OpenDrawerWrapper } from './style';
import useIosInstallPrompt from '../../PwaInstallPrompt/useIosInstallPrompt';

const SetupGuideDrawer = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [iosInstallPrompt, handleIOSInstallDeclined] = useIosInstallPrompt();

  if (!iosInstallPrompt) return null;

  const handleClose = () => {
    setDrawerOpen(true);
    handleIOSInstallDeclined();
  };
  return (
    <>
      {!drawerOpen && (
        <OpenDrawerWrapper className="open-drawer-wrapper">
          <CustomButtonIcon className="close-btn" onClick={handleClose}>
            <CloseXIcon />
          </CustomButtonIcon>

          <Box className="text-wrap">
            <Box className="icon-box">
              <img src="/favicon-144.png" alt="Logo" />
            </Box>

            <Box className="text-box">
              <Typography variant="h6" className="title-text">
                Betski Application
              </Typography>
              <Typography variant="body1" className="subtitle-text">
                Unlock Fun with Exclusive Features
              </Typography>
            </Box>
          </Box>

          <CustomButton buttonType="secondary" onClick={() => setDrawerOpen(true)}>
            Download
          </CustomButton>
        </OpenDrawerWrapper>
      )}

      <CustomDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        drawerTitleContent="iOS Setup Guide"
        className="setup-guide-drawer"
      >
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
                In Safari, navigate to Betski.com , then tap the Share button.
              </Typography>
            </Box>

            <Box component="li">
              Select “Add to Home Screen.”
              <Typography component="span" className="sub-text">
                From the menu, choose Add to Home Screen.
              </Typography>
            </Box>
          </Box>

          {/* <Box className="video-guide-box" /> */}
          <Box className="video-guide-box">
            <img
              src="https://betski-prod-storage.s3.us-east-1.amazonaws.com/assets/WhatsApp+Video+2025-12-21+at+21.20.51.gif"
              alt="iOS install guide"
              loading="lazy"
            />
          </Box>
        </SetupGuideDrawerWrapper>
      </CustomDrawer>
    </>
  );
};

export default SetupGuideDrawer;
