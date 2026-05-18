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
  const hasSgmMixError = useSelector((state) => {
    const allBets = state.sportsbook.betslip.bets || [];
    const hasSgm = allBets.some((b) => b?.isSameGameMulti);
    const hasNonSgm = allBets.some((b) => !b?.isSameGameMulti);
    return state.sportsbook.betslip.isCombo && hasSgm && hasNonSgm;
  });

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

      {isCombo && hasSgmMixError && (
        <Box className="text-box" sx={{ marginBottom: 1 }}>
          <Typography
            component="span"
            sx={{ color: 'error.main', fontSize: '0.875rem', textAlign: 'center', width: '100%' }}
          >
            {t('sameGameMultiCannotBeCombinedWithOtherMarkets')}
          </Typography>
        </Box>
      )}

      <Box className="text-box">
        <Typography component="span" className="text-left">
          {t('totalStake')}
        </Typography>
        <TotalWageredAmount />
      </Box>

      <Box className="text-box">
        <Typography component="span" className="text-left">
          {t('estimatedPayout')}
        </Typography>
        <PotentialWin />
      </Box>

      <TotalOdds />
    </>
  );
};

export default BetslipAmount;
