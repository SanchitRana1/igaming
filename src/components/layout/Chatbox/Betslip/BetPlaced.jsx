import React, { useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { Box, Card, CardContent, IconButton, Typography } from '@mui/material';
// import { CheckMarkIcon, CloseXIcon } from '../../../../assets/icons';
import { setBetPlaced } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';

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
    <Card className="betslip-card">
      <CardContent>
        <Box className="check-icon">
          CheckMarkIcon <Typography>Bet sent for Processing</Typography>
        </Box>
        <IconButton onClick={handleBetPlacedModal} className="close-btn">
          CloseXIcon{' '}
        </IconButton>
      </CardContent>
    </Card>
  );
};

export default BetPlaced;
