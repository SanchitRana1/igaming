import React, { useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
// import { CheckMarkIcon, CloseXIcon } from '../../../../assets/icons';
import { setBetPlaced } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import BetSlipCardWrapper from '../../BetSlip/components/BetSlipCard/style';
import CustomButtonIcon from '../../../Common_UI/CustomButton/CustomButtonIcon';
import CloseXIcon from '../../../../assets/icons/Close-X';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';

const BetPlaced = () => {
  // const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleBetPlacedModal = () => {
    dispatch(setBetPlaced(false));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setBetPlaced(false));
    }, 4000);
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [dispatch]);

  return (
    <BetSlipCardWrapper className="bet-slip-card ">
      <Box className="card-header">
        <Typography variant="h5" className="heading-text">
          <CircleCheckIcon className="copied" /> <Typography>Bet sent for Processing</Typography>
        </Typography>
        <CustomButtonIcon onClick={handleBetPlacedModal} className="close-btn">
          <CloseXIcon />
        </CustomButtonIcon>
      </Box>
    </BetSlipCardWrapper>
  );
};

export default BetPlaced;
