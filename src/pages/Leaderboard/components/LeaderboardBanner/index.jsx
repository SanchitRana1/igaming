import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { getLocalizedImageSrc, useImageWithFallback } from '@helpers/helper';
import useLeaderboardService from '../../hooks/useLeaderboardService';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import InfoIcon from '../../../../assets/icons/Info';
import LeaderboardBannerWrapper from './style';
import CustomMenuDropdown from '../../../../components/Common_UI/CustomMenuDropdown/CustomMenuDropdown';

const LeaderboardBanner = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const bgImgSrc = useImageWithFallback(
    getLocalizedImageSrc('/assets/images/stock-images/new-leaderboard-banner-bg-img-01.webp')
  );
  const bgImgSrcMobile = useImageWithFallback(
    getLocalizedImageSrc('/assets/images/stock-images/new-mobile-leaderboard-banner-bg-img-01.webp')
  );
  const [open, setOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState(null);
  const { fetchLeaderboard } = useLeaderboardService();
  const handleOpen = () => setOpen(true);
  const handleClose = (value) => {
    console.log('Modal closed with value:', value);
    setOpen(false);
  };
  const { t } = useTranslation();

  const timeRangeOptions = useMemo(
    () => [
      { value: '7days', title: '7 Days' },
      { value: '30days', title: '30 Days' },
      { value: 'lifetime', title: 'Lifetime' },
    ],
    []
  );

  useEffect(() => {
    if (!selectedRange && timeRangeOptions.length) {
      const defaultRange = timeRangeOptions.find((item) => item.value === 'lifetime') || timeRangeOptions[0];
      setSelectedRange(defaultRange);
      fetchLeaderboard({ filterValue: defaultRange?.value });
    }
  }, [selectedRange, timeRangeOptions, fetchLeaderboard]);

  const handleRangeSelect = (item) => {
    setSelectedRange(item);
    fetchLeaderboard({ filterValue: item?.value });
  };
  return (
    <>
      <LeaderboardBannerWrapper className="leaderboard-banner-wrapper">
        <Box className="leaderboard-banner-section">
          <Box className="leaderboard-banner-wrap">
            <Box className="leaderboard-banner-box">
              <Box
                className="bg-img-box"
                sx={{ backgroundImage: `${isMobile ? `url(${bgImgSrcMobile})` : `url(${bgImgSrc})`}` }}
              />
              {/* <Box className="text-box">
                <img src={`${brandLogoImg}`} alt="Brand Logo" className="brand-logo-img" />

                <Typography variant="h2" className="title-text">
                  {t('leaderboard')}
                </Typography>
                <Typography variant="h6" className="subtitle-text">
                  {t('betskiRush')}
                </Typography>
              </Box> */}

              <Box className="how-it-works-btn-box">
                {isMobile ? (
                  <CustomButtonIcon buttonType="quaternary" onClick={handleOpen}>
                    <InfoIcon />
                  </CustomButtonIcon>
                ) : (
                  <CustomButton buttonType="quaternary" onClick={handleOpen}>
                    {t('howItWorks')}
                  </CustomButton>
                )}
              </Box>
              <Box className="time-filter">
                <CustomMenuDropdown
                  buttonType="quaternary"
                  buttonContent={selectedRange?.title || 'Select timeframe'}
                  menuItems={timeRangeOptions}
                  selectedItem={selectedRange}
                  setSelectedItem={setSelectedRange}
                  onMenuItemClick={handleRangeSelect}
                  classCustomMenuDropdownBox="leaderboard-time-filter"
                />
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
            <b>{t('leaderboardDescription')}</b>
          </Typography>
          <Typography variant="body1" className="para-text" component="div">
            <p>
              <b>🎯 {t('xpRulesTitle')}</b>
            </p>
            <ul>
              <li>{t('sportsBetsRule')}</li>
              <li>{t('slotsRule')}</li>
            </ul>
            <p>
              <b>{t('originalGamesRule')}</b>
            </p>
            <ul>
              <li>{t('onePercentRule')}</li>
              <li>{t('twoPercentRule')}</li>
              <li>{t('threePercentRule')}</li>
              <li>{t('liveCasinoRule')}</li>
              {/* <li>{t('tableGamesRule')}</li> */}
              <li>{t('gameShowsRule')}</li>
            </ul>
          </Typography>
        </Box>
      </CustomModalDialog>
    </>
  );
};

export default LeaderboardBanner;
