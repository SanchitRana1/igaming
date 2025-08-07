import { Box, Collapse, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { CloseXIcon, LockIcon } from '../../../../../assets/icons';
import { addStakeInBet, removeOddfromBetslip } from '../../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { validateBetAmountWithDecimal } from '../../../../../utils/formValidation';
import OutcomeValue from '../../../../../pages/Sportsbook/shared/OutcomeValue';
import BetField from './BetField';
import usePrevious from '../../../../../pages/Sportsbook/Home/hooks/usePrevious';
import BetSlipCardWrapper from '../../../BetSlip/components/BetSlipCard/style';
import CloseXIcon from '../../../../../assets/icons/Close-X';
import CustomButtonIcon from '../../../../Common_UI/CustomButton/CustomButtonIcon';
import LockIcon from '../../../../../assets/icons/Lock';
import { navigateToPage } from '../../../../../helpers/store-operations';
// import { navigateToPage } from '../../../../../helpers/store-operations';

const Bet = ({ outcome, tabValue, isCombo, outcomeIndex }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const prevOdd = usePrevious(Number(outcome?.odds));
  const [oddChanged, setOddChanged] = useState(false);
  const timer = useRef();
  const { matchId, isLive, providerMatchId } = outcome;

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
    // <Card className={`betslip-card ${isCombo ? false : outcome.error ? 'error' : ''}`}>
    <BetSlipCardWrapper className={`bet-slip-card ${isCombo ? false : outcome.error ? 'error' : ''}`}>
      <Box className="card-header">
        {outcome?.isLive ? (
          <Typography component="span" className="live-label">
            Live
          </Typography>
        ) : null}
        <Typography
          variant="h5"
          className="heading-text"
          onClick={(e) => {
            e.stopPropagation();
            navigateToPage(
              '/sportsbook/event',
              {
                matchId,
                // sportId,
                isLive,
                providerMatchId,
              },
              navigate
            );
          }}
        >
          {`${outcome.homeTeam || ''} - ${outcome.awayTeam || ''}`}
        </Typography>
        <CustomButtonIcon onClick={() => removeOdd(outcomeIndex, outcome)} className="close-btn">
          <CloseXIcon />
        </CustomButtonIcon>
      </Box>

      <Box className="card-body">
        <Typography component="span" className="label-text">
          {outcome?.marketName || ''}
        </Typography>

        <Box className="winner-team-box">
          <Typography variant="h6" className="winner-team-name">
            {`${outcome.outcomeType}` === '1'
              ? outcome.homeTeam || ''
              : `${outcome.outcomeType}` === '2'
                ? outcome.awayTeam || ''
                : outcome?.outcomeType || ''}{' '}
          </Typography>
          <Typography component="span" className="winner-team-odd-text">
            {outcome?.status && outcome?.marketStatus === 'active' ? (
              <OutcomeValue oddValue={outcome?.odds} />
            ) : (
              <LockIcon />
            )}{' '}
          </Typography>
          {oddChanged ? (
            <Typography variant="subtitle2" className="odd-changed-msg">
              Odd Changed
            </Typography>
          ) : null}
        </Box>
      </Box>

      {/* 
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
            <LockIcon />
          )}
        </Typography>
        {oddChanged ? (
          <Typography variant="subtitle2" className="odd-changed-msg">
            Odd Changed
          </Typography>
        ) : null}
      </Box> */}

      {/* <IconButton onClick={() => removeOdd(outcomeIndex, outcome)} className="close-btn">
        Close{' '}
      </IconButton> */}

      {/* {bet.error ? ( */}

      {/* ) : null} */}
      <Collapse orientation="vertical" in={tabValue === 0} unmountOnExit>
        <BetField addStake={addStake} index={outcomeIndex} bet={outcome} />
      </Collapse>
      <Collapse in={isCombo ? false : !!outcome.error} unmountOnExit>
        <Typography className="error-msg" variant="body2">
          {outcome.error || ''}&nbsp;
        </Typography>
      </Collapse>
    </BetSlipCardWrapper>
  );
};

export default Bet;
