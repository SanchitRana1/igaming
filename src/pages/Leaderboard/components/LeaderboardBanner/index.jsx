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
                  <CustomButton buttonType="quaternary" onClick={handleOpen}>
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
          Climb the Betski Leaderboard by earning XP every time you play! XP depends on game type and bet size.{' '}
        </Typography>
        <Typography variant="body1" className="para-text">
          <b>🎯 XP Rules: </b>
          <br />
          <br />
          Sports Bets: x 3 <br />
          Slots: x 3 <br />
          <br />
          <b>Original Games: Based on house edge </b>
          <br />
          <br />
          1% x 1 <br />
          2% x 2 <br />
          3% x 3 <br />
          Live Casino: x 1 <br />
          Table Games: x 3 <br />
          Game Shows: x 3
        </Typography>
      </CustomModalDialog>
    </>
  );
};

export default LeaderboardBanner;
