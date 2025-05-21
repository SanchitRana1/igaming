/* eslint-disable react-refresh/only-export-components */
import React, { memo, useEffect, useRef } from 'react';
import { Button, CircularProgress, Typography } from '@mui/material';
import { formatMarketName } from '../../../../helpers/sportsBookHelper';
import { addOrRemoveToBetslip } from '../../../../helpers/store-operations';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { SPORT_ID_DRAW_OUTCOME } from '../../../../utils/constants';
import OutcomeValue from '../../shared/OutcomeValue';
import usePrevious from '../hooks/usePrevious';
import useOutcome from '../hooks/useOutcome';

const Outcome = ({ outcome, is2Column, index, i18n, match, market, betStatus, isLive }) => {
  const { isActive, oddName, isQuickBetLoading, quickBetError } = useOutcome(outcome, is2Column, match, isLive);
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

      // Remove the test classes
      if (btnRef.current.classList.contains('test-green')) {
        btnRef.current.classList.remove('test-green');
      }
      if (btnRef.current.classList.contains('test-red')) {
        btnRef.current.classList.remove('test-red');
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
          btnRef.current.classList.add('test-green'); // Add the test class for visual feedback
        }
        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-green');
            btnRef.current.classList.remove('test-green'); // Remove the test class after the animation end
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
          btnRef.current.classList.add('test-red'); // Add the test class for visual feedback
        }

        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-red');
            btnRef.current.classList.remove('test-red'); // Remove the test class after the animation ends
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

  if ((is2Column && index >= 2) || index >= 3) {
    return null;
  }
  if (SPORT_ID_DRAW_OUTCOME.includes(match?.sport?.providerSportId) && oddName === 'draw') {
    return (
      <Button key={outcome?.outcomeId} className="dash-outcome-btn" disabled>
        <Typography variant="subtitle1">—</Typography>
      </Button>
    );
  }
  return outcome?.active && betStatus && market?.status === 'active' ? (
    <CustomButton
      buttonType="quaternary"
      fullWidth
      disabled={quickBetError || isQuickBetLoading}
      ref={btnRef}
      key={outcome?.outcomeId}
      className={isQuickBetLoading || isActive || quickBetError ? 'bet-place' : ''}
      onClick={() =>
        addOrRemoveToBetslip(
          outcome,
          match,
          market,
          oddName,
          formatMarketName(
            market?.matchMarket?.marketName?.[i18n?.language],
            market?.matchMarket?.specifier || '',
            null
          ),
          isActive,
          isLive
        )
      }
    >
      {!isQuickBetLoading ? (
        quickBetError ? (
          <>dsfsdf</>
        ) : (
          <>
            <Typography component="span">{oddName}</Typography>
            <Typography component="span" className="odds-value-text">
              <OutcomeValue oddValue={outcome?.odd} />
            </Typography>
          </>
        )
      ) : (
        <CircularProgress size="35px" />
      )}
    </CustomButton>
  ) : (
    <CustomButton fullWidth buttonType="quaternary" key={outcome?.outcomeId} className="locked-market-btn" disabled>
      {/* <SvgIcon> */}
      {/* <LockIcon /> */}
      Lock
      {/* </SvgIcon> */}
    </CustomButton>
  );
};

export default memo(Outcome);
