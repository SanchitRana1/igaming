import React, { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import InfoIcon from '../../../../assets/icons/Info';
import LeaderboardBannerWrapper from './style';

const bgImgSrc = '/assets/images/stock-images/leaderboard-banner-bg-img-01.webp';
const brandLogoImg = '/assets/images/stock-images/brand-logo-white.webp';

const LeaderboardBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = (value) => {
    console.log('Modal closed with value:', value);
    setOpen(false);
  };

  return (
    <>
      <LeaderboardBannerWrapper className="leaderboard-banner-wrapper">
        <Box className="leaderboard-banner-section">
          <Box className="leaderboard-banner-wrap">
            <Box className="leaderboard-banner-box">
              <Box className="bg-img-box" sx={{ backgroundImage: `url(${bgImgSrc})` }} />
              <Box className="text-box">
                <img src={`${brandLogoImg}`} alt="Brand Logo" className="brand-logo-img" />

                <Typography variant="h2" className="title-text">
                  Leaderboard
                </Typography>
                <Typography variant="h6" className="subtitle-text">
                  Betski XP Rush - Climb the Rank for the Token Drop!
                </Typography>
              </Box>

              <Box className="how-it-works-btn-box">
                {isMobile ? (
                  <CustomButtonIcon buttonType="quaternary" onClick={handleOpen}>
                    <InfoIcon />
                  </CustomButtonIcon>
                ) : (
                  <CustomButton buttonType="quaternary" startIcon={<InfoIcon />} onClick={handleOpen}>
                    How it Works
                  </CustomButton>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </LeaderboardBannerWrapper>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        dialogTitleContent="Leaderboard"
        customModalDialog="how-it-works-modal-dialog"
      >
        <Typography variant="body1" className="para-text">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </Typography>
        <Typography variant="body1" className="para-text">
          Lorem Ipsum has been the industry&#39;s standard dummy text ever since the 1500s, when an unknown printer took
          a galley of type and scrambled it to make a type specimen book.
        </Typography>
      </CustomModalDialog>
    </>
  );
};

export default LeaderboardBanner;
