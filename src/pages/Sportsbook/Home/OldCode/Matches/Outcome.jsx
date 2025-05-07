/* eslint-disable react-refresh/only-export-components */
import React, { memo, useEffect, useRef } from 'react';
import { CircularProgress, SvgIcon, Typography } from '@mui/material';
import { formatMarketName } from '../../../../helpers/sportsBookHelper';
import { addOrRemoveToBetslip } from '../../../../helpers/store-operations';
import { CrossCircleIcon, LockIcon } from '../../../../assets/icons';
import useOutcome from '../../hooks/useOutcome';
import OutcomeValue from '../../shared/OutcomeValue';
import usePrevious from '../../hooks/usePrevious';
import { SPORT_ID_DRAW_OUTCOME } from '../../../../constants';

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
  }, [ outcome?.odd ]);

  if ((is2Column && index >= 2) || index >= 3) {
    return null;
  }
  if (SPORT_ID_DRAW_OUTCOME.includes(match?.sport?.providerSportId) && oddName === 'draw') {
    return (
      <CustomButton buttonType="quaternary" key={outcome?.outcomeId} className="dash-outcome-btn" disabled>
        <Typography variant="subtitle1">—</Typography>
      </CustomButton>
    );
  }
  return outcome?.active && betStatus && market?.status === 'active' ? (
    <CustomButton
      buttonType="quaternary"
      disabled={quickBetError || isQuickBetLoading}
      ref={btnRef}
      key={outcome?.outcomeId}
      className={isQuickBetLoading || isActive || quickBetError ? 'selected' : ''}
      onClick={() =>
        addOrRemoveToBetslip(
          outcome,
          match,
          market,
          oddName,
          formatMarketName(
            market?.matchMarket?.marketName?.[ i18n?.language ],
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
          <CrossCircleIcon />
        ) : (
          <>
            <Typography variant="subtitle1">{oddName}</Typography>
            <Typography variant="subtitle2">
              <OutcomeValue oddValue={outcome?.odd} />
            </Typography>
          </>
        )
      ) : (
        <CircularProgress size="35px" />
      )}
    </CustomButton>
  ) : (
    <CustomButton buttonType="quaternary" key={outcome?.outcomeId} className="locked-market-btn" disabled>
      <SvgIcon>
        <LockIcon />
      </SvgIcon>
    </CustomButton>
  );
};

export default memo(Outcome);
