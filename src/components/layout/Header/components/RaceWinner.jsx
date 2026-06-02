import React from 'react';
import { Typography, Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
// import LogoWhite2 from '../../../../../public/assets/images/stock-images/logo_white_2.webp';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import { RaceWinnerModalWrapper } from '../style';
import GoldCoinsIcons from '../../../../assets/icons/GoldCoinsIcons';
import CupsIcons from '../../../../assets/icons/CupsIcons';
import DataBaseIcons from '../../../../assets/icons/DataBaseIcons';
import { getUpdateNotificationStart } from '../../../../redux-saga/notifications/notifications.redux';
import { formatCurrencyComma } from '../../../../helpers/helper';

const imgPath = '/assets/images/stock-images/';
/* eslint-disable arrow-body-style */
const RaceWinner = ({ open = false, setOpen, data }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onHandleClose = () => {
    if (data?.id) {
      dispatch(
        getUpdateNotificationStart({
          notificationId: data.id,
          isRead: false,
        })
      );
    }
    setOpen(false);
  };

  const handleJoinNextRace = () => {
    if (data?.id) {
      dispatch(
        getUpdateNotificationStart({
          notificationId: data.id,
          isRead: false,
        })
      );
    }
    navigate('/weekly-races');
    setOpen(false);
  };

  return (
    <CustomModalDialog
      open={open}
      onClose={onHandleClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent={
        <Box className="brand-logo-box">
          <img src={BrandLogo} alt="Brand Logo" />
        </Box>
      }
      customModalDialog="welcombonus-modal-dialog"
    >
      <RaceWinnerModalWrapper>
        <Box className="race-winner-wrap">
          <Box className="race-winner-box">
            <Box className="race-winner-banner-wrap">
              <Box className="race-winner-banner-box">
                <img src={`${imgPath}race-winner-bg.webp`} alt="Icon" />
              </Box>
            </Box>

            <Box className="rw-rw-title-text-box">
              <Typography variant="h6" className="rw-title-text">
                {t('raceFinished')}
              </Typography>
              <Typography variant="body1" className="rw-para-text">
                {t('raceWinMessage', { rank: data?.rank || 3, amount: formatCurrencyComma(data?.amount || 2540) })}
              </Typography>
              <Typography variant="body1" className="rw-place-text">
                {t('raceFirstPlaceMessage')}
              </Typography>
              <Typography variant="body1" className="rw-info-text">
                {t('raceOutOfPlayers', { total: data?.totalPlayers || 2540 })}
              </Typography>
            </Box>

            <Box className="rw-key-rules-box">
              <Box className="key-rules-content">
                <Box className="keyrules-items-wrap">
                  <Typography variant="body1" className="key-rules-items">
                    <CupsIcons />
                    {t('racePrize')}: <strong> $XXX</strong>
                  </Typography>

                  <Typography variant="body1" className="key-rules-items">
                    <DataBaseIcons />
                    {t('type')}: <strong> {t('Cash')}</strong>
                  </Typography>
                </Box>

                <Box className="total-balance-box">
                  <GoldCoinsIcons />
                  <Typography className="total-bal-title">
                    <span className="total-title">
                      {t('totalWagered')}: <strong> $X,XXX</strong>
                    </span>
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box className="btn-box">
              <CustomButton fullWidth buttonType="primary" onClick={handleJoinNextRace}>
                {t('joinNextRace')}
              </CustomButton>
            </Box>
            <Box className="bottom-text-box">
              <div className="link-text">🔥 {t('nextRaceLiveNow')}</div>
            </Box>
          </Box>
        </Box>
      </RaceWinnerModalWrapper>
    </CustomModalDialog>
  );
};

export default RaceWinner;
