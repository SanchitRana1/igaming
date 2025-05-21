/* eslint-disable react-refresh/only-export-components */
import React, { memo, useEffect, useRef } from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { addOrRemoveToBetslip } from '../../../../helpers/store-operations';
import useOutcome from '../../Home/hooks/useOutcome';
import OutcomeValue from '../../shared/OutcomeValue';
import usePrevious from '../../Home/hooks/usePrevious';
import { SPORT_ID_DRAW_OUTCOME } from '../../../../utils/constants';
import CloseXIcon from '../../../../assets/icons/Close-X';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Outcome = ({ outcome, is2Column, market, marketName, betStatus, isLive, isMarketActive, outcomeslength }) => {
  const singleEvent = useSelector((state) => state.sportsbook.singleEvent.singleEvent);
  const { isActive, oddName, isQuickBetLoading, quickBetError } = useOutcome(outcome, is2Column, singleEvent, isLive);
  const prevOdd = usePrevious(Number(outcome?.odd));
  const btnRef = useRef();
  const removeTimeout = useRef();
  useEffect(() => {
    const clearClasses = () => {
      // Remove the animation classes
      if (btnRef.current.classList.contains('animation-green')) {
        btnRef.current.classList.remove('animation-green');
      }
      if (btnRef.current.classList.contains('animation-red')) {
        btnRef.current.classList.remove('animation-red');
      }

      // Remove the test classes
      if (btnRef.current.classList.contains('test-green')) {
        btnRef.current.classList.remove('test-green');
      }
      if (btnRef.current.classList.contains('test-red')) {
        btnRef.current.classList.remove('test-red');
      }
    };

    if (prevOdd < Number(outcome?.odd)) {
      // If odds are higher (green), clear any previous classes
      if (removeTimeout.current) {
        clearTimeout(removeTimeout.current);
      }
      if (btnRef.current) {
        clearClasses();
        btnRef.current.classList.add('animation-green');
        btnRef.current.classList.add('test-green'); // Add the test class for visual feedback

        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-green');
            btnRef.current.classList.remove('test-green'); // Remove the test class after the animation ends
          }
        }, 6000);
      }
    }

    if (prevOdd > Number(outcome?.odd)) {
      // If odds are lower (red), clear any previous classes
      if (removeTimeout.current) {
        clearTimeout(removeTimeout.current);
      }
      if (btnRef.current) {
        clearClasses();
        btnRef.current.classList.add('animation-red');
        btnRef.current.classList.add('test-red'); // Add the test class for visual feedback

        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-red');
            btnRef.current.classList.remove('test-red'); // Remove the test class after the animation ends
          }
        }, 6000);
      }
    }

    // Cleanup on component unmount or effect re-run
    return () => {
      if (removeTimeout.current) {
        clearTimeout(removeTimeout.current);
      }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outcome?.odd]);

  if (
    SPORT_ID_DRAW_OUTCOME.includes(singleEvent?.sport?.providerSportId) &&
    oddName === 'draw' &&
    market?.matchMarket?.providerMarketId === '1'
  ) {
    return (
      <CustomButton key={outcome?.outcomeId} disabled>
        <Typography variant="span">—</Typography>
      </CustomButton>
    );
  }

  return outcome?.active && betStatus && isMarketActive ? (
    <Box className="sportsbook-markets-odds-grid">
      <Box className="odds-btn-box">
        {outcomeslength < 3 && (
          <Box className="odds-labels-box">
            <Typography variant="h6" className="odds-label-text">
              {oddName}
            </Typography>
          </Box>
        )}

        <Button
          buttonType="quaternary"
          fullWidth
          disabled={quickBetError || isQuickBetLoading}
          ref={btnRef}
          onClick={() => addOrRemoveToBetslip(outcome, singleEvent, market, oddName, marketName, isActive, isLive)}
          key={outcome?.outcomeId}
          className={isQuickBetLoading || isActive || quickBetError ? 'bet-place' : ''}
        >
          {!isQuickBetLoading ? (
            quickBetError ? (
              <CloseXIcon />
            ) : (
              <>
                <Typography component="span">{oddName}</Typography>
                <Typography component="span" className="odds-value-text">
                  <OutcomeValue oddValue={outcome?.odd} />
                </Typography>
              </>
            )
          ) : (
            <CircularProgress />
          )}
        </Button>
      </Box>
    </Box>
  ) : null;
};

export default memo(Outcome);
