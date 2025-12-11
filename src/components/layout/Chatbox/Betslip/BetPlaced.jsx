import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import Lottie from 'lottie-react';
import loadingAnimation from '../../../../../public/assets/images/json-animation/loading.json';
// import { CheckMarkIcon, CloseXIcon } from '../../../../assets/icons';
import { setBetPlaced } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
// import notify from '../../../../helpers/notify.helpers';
// import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
// import CloseXIcon from '../../../../assets/icons/Close-X';

const BetPlaced = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  // const handleBetPlacedModal = () => {
  //   dispatch(setBetPlaced(false));
  // };

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setBetPlaced(false));
      // notify('SUCCESS', t('BET_PLACED_SUCCESS'), 'top-right');
    }, 4000);
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [dispatch, t]);

  return (
    <Box className="empty-bet-slip-card">
      <Box className="img-box">
        <Box className="lottie-animation-box">
          <Lottie animationData={loadingAnimation} loop />
        </Box>
      </Box>
      <Typography variant="h6" className="text">
        {t('betSentForProcessing')}
      </Typography>
      {/* <CustomButtonIcon onClick={handleBetPlacedModal} className="close-btn">
        <CloseXIcon />
      </CustomButtonIcon> */}
    </Box>
  );
};

export default BetPlaced;
