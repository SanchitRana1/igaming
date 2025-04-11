import { Box, Card, CardContent, Collapse, IconButton, SvgIcon, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
// import { CloseXIcon, LockIcon } from '../../../../../assets/icons';
import { addStakeInBet, removeOddfromBetslip } from '../../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { validateBetAmountWithDecimal } from '../../../../../utils/formValidation';
import OutcomeValue from '../../../../../pages/Sportsbook/OldCode/shared/OutcomeValue';
import BetField from './BetField';
import usePrevious from '../../../../../pages/Sportsbook/OldCode/hooks/usePrevious';

const Bet = ({ outcome, tabValue, isCombo, outcomeIndex }) => {
  const dispatch = useDispatch();
  const prevOdd = usePrevious(Number(outcome?.odds));
  const [oddChanged, setOddChanged] = useState(false);
  const timer = useRef();

  useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current);
    }
    if (prevOdd && prevOdd !== Number(outcome?.odds)) {
      setOddChanged(true);
      timer.current = setTimeout(() => {
        setOddChanged(false);
      }, 4000);
    }
    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outcome?.odds]);

  const addStake = (e, index, bet, displayInFiat) => {
    const value = e.target.value;
    if (validateBetAmountWithDecimal(value)) {
      dispatch(addStakeInBet({ stake: value, index, odd: bet, displayInFiat }));
    }
  };
  const removeOdd = (index, bet) => {
    dispatch(removeOddfromBetslip({ index, betDetails: bet }));
  };

  return (
    <Card className={`betslip-card ${isCombo ? false : outcome.error ? 'error' : ''}`}>
      <CardContent>
        <Box className="text-box">
          <Typography variant="subtitle1" className="text-1">
            {`${outcome.outcomeType}` === '1'
              ? outcome.homeTeam || ''
              : `${outcome.outcomeType}` === '2'
                ? outcome.awayTeam || ''
                : outcome?.outcomeType || ''}
          </Typography>
          <Typography variant="subtitle1" className="text-1">
            {outcome?.marketName || ''}
          </Typography>
          <Typography variant="subtitle2" className="text-2">
            {`${outcome.homeTeam || ''} - ${outcome.awayTeam || ''}`}
          </Typography>
          <Typography variant="subtitle1" className="text-3">
            {`${outcome?.betStatus}` === '1' && outcome?.status && outcome?.marketStatus === 'active' ? (
              <>
                @<OutcomeValue oddValue={outcome?.odds} />
              </>
            ) : (
              <SvgIcon>Lock </SvgIcon>
            )}
          </Typography>
          {oddChanged ? (
            <Typography variant="subtitle2" className="odd-changed-msg">
              Odd Changed
            </Typography>
          ) : null}
        </Box>

        <IconButton onClick={() => removeOdd(outcomeIndex, outcome)} className="close-btn">
          Close{' '}
        </IconButton>

        {/* {bet.error ? ( */}

        {/* ) : null} */}
        <Collapse className="amount-input-wrapper" orientation="vertical" in={tabValue === 0} unmountOnExit>
          <Box className="amount-input-box combo-input-box">
            <BetField addStake={addStake} index={outcomeIndex} bet={outcome} />
          </Box>
        </Collapse>
        <Collapse in={isCombo ? false : !!outcome.error} unmountOnExit>
          <Typography className="error-msg" variant="body2">
            {outcome.error || ''}&nbsp;
          </Typography>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default Bet;
