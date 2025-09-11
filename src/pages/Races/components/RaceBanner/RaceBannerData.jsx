import React, { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import Timer from '../../../../components/Common_UI/Timer';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import InfoIcon from '../../../../assets/icons/Info';

const RaceBannerData = ({ amountText, titleText }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = (value) => {
    console.log('Modal closed with value:', value);
    setOpen(false);
  };

  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <>
      <Box className="race-banner-data-wrap">
        <Box className="race-banner-data-box">
          <Box className="title-text-box">
            <Typography variant="h2" className="amount-text">
              {amountText}
            </Typography>
            <Typography variant="h2" className="title-text">
              {titleText}
            </Typography>
          </Box>

          <Box className="btn-wrap">
            <Box className="btn-grp-box">
              <CustomButton
                buttonType={location.pathname === '/weekly-races' ? 'secondary' : ''}
                onClick={() => handleNavigate('/weekly-races')}
              >
                Weekly
              </CustomButton>

              <CustomButton
                buttonType={location.pathname === '/monthly-races' ? 'secondary' : ''}
                onClick={() => handleNavigate('/monthly-races')}
              >
                Monthly
              </CustomButton>
            </Box>

            <Box className="how-it-works-btn-box">
              {isMobile ? (
                <CustomButtonIcon buttonType="quaternary" onClick={handleOpen}>
                  <InfoIcon />
                </CustomButtonIcon>
              ) : (
                <CustomButton buttonType="tertiary" onClick={handleOpen}>
                  How it Works
                </CustomButton>
              )}
            </Box>
          </Box>
        </Box>

        <Box className="race-timer-box">
          <Typography component="label" className="label-text">
            Race resets in:
          </Typography>
          <Timer days="02" hours="31" minutes="01" seconds="11" />
        </Box>
      </Box>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        dialogTitleContent={location.pathname === '/weekly-races' ? 'Weekly Races' : 'Monthly Races'}
        customModalDialog="how-it-works-modal-dialog"
      >
        {location.pathname === '/weekly-races' ? (
          <>
            <Typography variant="body1" className="para-text">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </Typography>
            <Typography variant="body1" className="para-text">
              Lorem Ipsum has been the industry&#39;s standard dummy text ever since the 1500s, when an unknown printer
              took a galley of type and scrambled it to make a type specimen book.
            </Typography>
          </>
        ) : (
          <>
            <Typography variant="body1" className="para-text">
              It has survived not only five centuries, but also the leap into electronic typesetting, remaining
              essentially unchanged.
            </Typography>
            <Typography variant="body1" className="para-text">
              It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and
              more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </Typography>
          </>
        )}
      </CustomModalDialog>
    </>
  );
};

export default RaceBannerData;
