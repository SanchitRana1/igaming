/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import Timer from '../../../../components/Common_UI/Timer';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import InfoIcon from '../../../../assets/icons/Info';
import { getTimeLeft } from '../../../../helpers/helper';
import CustomSkeleton from '../../../../components/Common_UI/CustomSkeleton';
// import useRaces from '../../hooks/useRaces';

const RaceBannerData = ({ amountText, titleText, endDate, config }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { weeklyRacesLoading, monthlyRacesLoading } = useSelector((state) => state.races);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(endDate));
  const type = location.pathname === '/weekly-races' ? 'Weekly' : 'Monthly';
  useEffect(() => {
    if (!endDate) return undefined;
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(endDate));
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [endDate]);

  const handleOpen = () => setOpen(true);
  const handleClose = (value) => {
    console.log('Modal closed with value:', value);
    setOpen(false);
  };

  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  if (monthlyRacesLoading || weeklyRacesLoading) {
    return (
      <Box className="race-banner-data-wrap">
        <Box className="race-banner-data-box">
          <Box className="title-text-box">
            <CustomSkeleton height={40} />
          </Box>
          <Box className="btn-wrap">
            <CustomSkeleton height={40} />
          </Box>
        </Box>
        <Box className="race-timer-box">
          <CustomSkeleton height={40} style={{ marginTop: 8 }} />
        </Box>
      </Box>
    );
  }
  return (
    <>
      <Box className="race-banner-data-wrap">
        <Box className="race-banner-data-box">
          <Box className="title-text-box">
            <Typography variant="h2" className="amount-text">
              {amountText}
            </Typography>
            <Typography var returniant="h2" className="title-text">
              {titleText}
            </Typography>
          </Box>

          <Box className="btn-wrap">
            <Box className="btn-grp-box">
              <CustomButton
                buttonType={location.pathname === '/weekly-races' ? 'secondary' : ''}
                onClick={() => (config?.weekly?.endDate ? handleNavigate('/weekly-races') : null)}
                disabled={!config?.weekly?.endDate}
              >
                {t('weekly')}
              </CustomButton>

              <CustomButton
                buttonType={location.pathname === '/monthly-races' ? 'secondary' : ''}
                onClick={() => (config?.monthly?.endDate ? handleNavigate('/monthly-races') : null)}
                disabled={!config?.monthly?.endDate}
              >
                {t('monthly')}
              </CustomButton>
            </Box>

            <Box className="how-it-works-btn-box">
              {isMobile ? (
                <CustomButtonIcon buttonType="quaternary" onClick={handleOpen}>
                  <InfoIcon />
                </CustomButtonIcon>
              ) : (
                <CustomButton buttonType="tertiary" onClick={handleOpen}>
                  {t('howItWorks')}
                </CustomButton>
              )}
            </Box>
          </Box>
        </Box>

        <Box className="race-timer-box">
          {timeLeft ? (
            <>
              <Typography component="label" className="label-text">
                {t('raceResetsIn')}
              </Typography>
              <Timer
                days={String(timeLeft.days).padStart(2, '0')}
                hours={String(timeLeft.hours).padStart(2, '0')}
                minutes={String(timeLeft.minutes).padStart(2, '0')}
                seconds={String(timeLeft.seconds).padStart(2, '0')}
              />
            </>
          ) : (
            <Typography component="label" className="label-text">
              {t('raceWillStartSoon')}
            </Typography>
          )}
        </Box>
      </Box>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        dialogTitleContent={location.pathname === '/weekly-races' ? t('weeklyRaces') : t('monthlyRaces')}
        customModalDialog="how-it-works-modal-dialog"
      >
        <Box
          sx={{
            '& p': {
              marginBottom: '0.5rem',
              lineHeight: 1.5,
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.8)`,
            },
            '& ul': { paddingLeft: '0.5rem', marginBottom: '0.5rem', listStyle: 'none' },
            '& li': {
              marginBottom: '0.1rem',
              lineHeight: 1.5,
              color: theme.palette.text.secondary,
              fontWeight: 600,
              paddingLeft: theme.spacing(1.5),
              position: 'relative',
            },
            '& li::before': {
              content: '"➤"',
              position: 'absolute',
              left: 0,
              top: '0.1em',
              color: theme.palette.secondary.main,
              fontWeight: 700,
            },
            '& b': { color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.9)` },
          }}
        >
          <Typography variant="body1" className="para-text" component="div">
            <p>
              <b>🎯 {type === 'Monthly' ? t('monthlyRaces') : t('weeklyRaces')}</b>
            </p>
            <b>{type === 'Monthly' ? t('monthlyRaceDescription') : t('weeklyRaceDescription')}</b>
          </Typography>
          <Typography variant="body1" className="para-text" component="div">
            <p>
              <b>⚙️ {t('wagerMultipliers')}</b>
            </p>
            <ul>
              <li>{t('raceSportsBetsRule')}</li>
              <li>{t('raceSlotsRule')}</li>
              <li>{t('raceGameShowsRule')}</li>
              <li>{t('raceLiveCasinoRule')}</li>
              <li>{t('raceOriginalGamesRule')}</li>
            </ul>
          </Typography>
        </Box>
      </CustomModalDialog>
    </>
  );
};

export default RaceBannerData;
