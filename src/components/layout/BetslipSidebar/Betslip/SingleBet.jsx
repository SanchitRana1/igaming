import { Box, Card, CardContent, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { CloseXIcon } from '../../../../assets/icons';
import { addStakeInBet, removeOddfromBetslip } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { validateBetAmountWithDecimal } from '../../../../utils/formValidation';

const SingleBet = () => {
  const dispatch = useDispatch();
  const bets = useSelector((state) => state.sportsbook.betslip.bets);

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
    ? bets.map((bet, index) => (
        <Card key={`${bet?.matchId}${bet?.providerOutcomeId}${bet?.outcomeType}`} className="betslip-card">
          <CardContent>
            <Box className="text-box">
              <Typography variant="subtitle1" className="text-1">
                {`${bet.outcomeType}` === '1'
                  ? bet.homeTeam || ''
                  : `${bet.outcomeType}` === '2'
                    ? bet.awayTeam || ''
                    : bet?.outcomeType || ''}
              </Typography>
              <Typography variant="subtitle1" className="text-1">
                {bet?.marketName || ''}
              </Typography>
              <Typography variant="subtitle2" className="text-2">
                {`${bet.homeTeam || ''} - ${bet.awayTeam || ''}`}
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
      ))
    : null;
};

export default SingleBet;
