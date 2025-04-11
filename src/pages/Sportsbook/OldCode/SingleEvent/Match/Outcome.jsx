/* eslint-disable react-refresh/only-export-components */
import React, { memo, useEffect, useRef } from 'react';
import { Button, CircularProgress, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { addOrRemoveToBetslip } from '../../../../../helpers/store-operations';
import useOutcome from '../../hooks/useOutcome';
import OutcomeValue from '../../shared/OutcomeValue';
import usePrevious from '../../hooks/usePrevious';
import { SPORT_ID_DRAW_OUTCOME } from '../../../../../utils/constants';
import CloseXIcon from '../../../../../assets/icons/Close-X';

const Outcome = ({ outcome, is2Column, market, marketName, betStatus, isLive, isMarketActive }) => {
  const singleEvent = useSelector((state) => state.sportsbook.singleEvent.singleEvent);
  const { isActive, oddName, isQuickBetLoading, quickBetError } = useOutcome(outcome, is2Column, singleEvent, isLive);
  const prevOdd = usePrevious(Number(outcome?.odd));
  const btnRef = useRef();
  const removeTimeout = useRef();

  useEffect(() => {
    const clearClasses = () => {
      if (btnRef.current.classList.contains('animation-green')) {
        btnRef.current.classList.remove('animation-green');
      }
      if (btnRef.current.classList.contains('animation-red')) {
        btnRef.current.classList.remove('animation-red');
      }
    };
    if (prevOdd < Number(outcome?.odd)) {
      if (removeTimeout.current) {
        clearTimeout(removeTimeout.current);
      }
      if (btnRef.current) {
        clearClasses();
        if (btnRef.current) {
          btnRef.current.classList.add('animation-green');
        }
        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-green');
          }
        }, 6000);
      }
    }
    if (prevOdd > Number(outcome?.odd)) {
      if (removeTimeout.current) {
        clearTimeout(removeTimeout.current);
      }
      if (btnRef.current) {
        clearClasses();
        if (btnRef.current) {
          btnRef.current.classList.add('animation-red');
        }

        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-red');
          }
        }, 6000);
      }
    }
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
      <Button key={outcome?.outcomeId} className="dash-outcome-btn" disabled>
        <Typography variant="subtitle1">—</Typography>
      </Button>
    );
  }

  return outcome?.active && betStatus && isMarketActive ? (
    <Button
      disabled={quickBetError || isQuickBetLoading}
      ref={btnRef}
      onClick={() => addOrRemoveToBetslip(outcome, singleEvent, market, oddName, marketName, isActive, isLive)}
      key={outcome?.outcomeId}
      className={isQuickBetLoading || isActive || quickBetError ? 'selected' : ''}
    >
      {!isQuickBetLoading ? (
        quickBetError ? (
          <CloseXIcon />
        ) : (
          <>
            <Typography variant="subtitle1">{oddName}</Typography>
            <Typography variant="subtitle2">
              <OutcomeValue oddValue={outcome?.odd} />
            </Typography>
          </>
        )
      ) : (
        <CircularProgress />
      )}
    </Button>
  ) : null;
};

export default memo(Outcome);
