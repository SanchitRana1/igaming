import { Box, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import TotalOdds from './TotalOdds';
import TotalWageredAmount from './TotalWageredAmount';
import PotentialWin from './PottentialWin';

const BetslipAmount = () => {
  const { t } = useTranslation();
  const isCombo = useSelector((state) => state.sportsbook.betslip.isCombo);
  const hasSameMatchBetsError = useSelector((state) => state.sportsbook.betslip.hasSameMatchBetsError);

  return (
    <>
      {isCombo && hasSameMatchBetsError && (
        <Box className="text-box" sx={{ marginBottom: 1 }}>
          <Typography
            component="span"
            sx={{ color: 'error.main', fontSize: '0.875rem', textAlign: 'center', width: '100%' }}
          >
            {t('betDetails.multiBetSameMatchError')}
          </Typography>
        </Box>
      )}

      <Box className="text-box">
        <Typography component="span" className="text-left">
          Total Stake
        </Typography>
        <TotalWageredAmount />
      </Box>

      <Box className="text-box">
        <Typography component="span" className="text-left">
          Est. Payout
        </Typography>
        <PotentialWin />
      </Box>

      <TotalOdds />
    </>
  );
};

export default BetslipAmount;
