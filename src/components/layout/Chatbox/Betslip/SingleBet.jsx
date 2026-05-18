import { Box, Card, CardContent, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import i18next from 'i18next';
// import { CloseXIcon } from '../../../../assets/icons';
import { addStakeInBet, removeOddfromBetslip } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { validateBetAmountWithDecimal } from '../../../../utils/formValidation';

const SingleBet = () => {
  const dispatch = useDispatch();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);

  // Helper function to get text in current language
  const getLocalizedText = (data, fallback = '') => {
    if (!data) return fallback;
    if (typeof data === 'string') return data;
    if (typeof data === 'object') {
      return data[i18next.language] || data.en || fallback;
    }
    return fallback;
  };

  // Helper function to replace all placeholders
  const replaceAllPlaceholders = (text, homeTeam, awayTeam) => {
    if (!text || typeof text !== 'string') return text;
    let result = text;

    // Replace team placeholders
    result = result.replaceAll('{$competitor1}', homeTeam || '').replaceAll('{$competitor2}', awayTeam || '');

    // Remove any remaining placeholders (hcp, total, etc.) - these should already be replaced
    // but in case they're not, we'll strip the curly braces
    result = result.replaceAll(/\{[^}]*\}/g, '');

    return result;
  };

  const addStake = (e, index, bet) => {
    const value = e.target.value;
    if (validateBetAmountWithDecimal(value)) {
      dispatch(addStakeInBet({ stake: value, index, odd: bet }));
    }
  };
  const removeOdd = (index, bet) => {
    dispatch(removeOddfromBetslip({ index, betDetails: bet }));
  };

  return bets.length
    ? bets.map((bet, index) => {
        // Get localized team names first
        const homeTeam = getLocalizedText(bet.homeTeamData, bet.homeTeam);
        const awayTeam = getLocalizedText(bet.awayTeamData, bet.awayTeam);

        // Get localized text and replace placeholders
        // For market name: use raw data with language support
        let marketName = getLocalizedText(bet.marketNameData, bet.marketName);
        marketName = replaceAllPlaceholders(marketName, homeTeam, awayTeam);

        // For outcome type: prefer the already-formatted outcomeType over raw data
        let outcomeType = bet.outcomeType || getLocalizedText(bet.outcomeTypeData, '');
        // Only replace team placeholders if they exist
        if (outcomeType.includes('{$competitor')) {
          outcomeType = replaceAllPlaceholders(outcomeType, homeTeam, awayTeam);
        }

        return (
          <Card key={`${bet?.matchId}${bet?.providerOutcomeId}${bet?.outcomeType}`} className="betslip-card">
            <CardContent>
              <Box className="text-box">
                <Typography variant="subtitle1" className="text-1">
                  {`${outcomeType}` === '1'
                    ? homeTeam || ''
                    : `${outcomeType}` === '2'
                      ? awayTeam || ''
                      : outcomeType || ''}
                </Typography>
                <Typography variant="subtitle1" className="text-1">
                  {marketName || ''}
                </Typography>
                <Typography variant="subtitle2" className="text-2">
                  {`${homeTeam || ''} - ${awayTeam || ''}`}
                </Typography>
                <Typography variant="subtitle1" className="text-3">
                  {`@ ${bet?.odds}`}
                </Typography>
              </Box>
              <Box className="amount-input-box">
                <TextField
                  type="text"
                  // placeholder="0"
                  value={bet?.stake}
                  onChange={(e) => addStake(e, index, bet)}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                />
              </Box>
              <IconButton onClick={() => removeOdd(index, bet)} className="close-btn">
                X{' '}
              </IconButton>
            </CardContent>
          </Card>
        );
      })
    : null;
};

export default SingleBet;
