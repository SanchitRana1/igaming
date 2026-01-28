/* eslint-disable react-refresh/only-export-components */
import React, { memo, useEffect, useRef } from 'react';
import { Typography, useMediaQuery, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import { addOrRemoveToBetslip } from '../../../../helpers/store-operations';
import useOutcome from '../../Home/hooks/useOutcome';
import OutcomeValue from '../../shared/OutcomeValue';
import usePrevious from '../../Home/hooks/usePrevious';
import { SPORT_ID_DRAW_OUTCOME } from '../../../../utils/constants';
import CloseXIcon from '../../../../assets/icons/Close-X';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import LockIcon from '../../../../assets/icons/Lock';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import { getOddName, getTypeEn } from '../../../../helpers/sportsBookHelper';

const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

const Outcome = ({
  outcome,
  is2Column,
  market,
  marketName,
  isLive,
  isMarketActive,
  providerMatchId,
  gridView,
  isSameGameMulti,
  sameGameSelections,
  onSameGameToggle,
  isCbOddsLoading,
  availableSelectionMap,
}) => {
  const singleEvent = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const { teams } = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const { isActive, oddName, isQuickBetLoading, quickBetError } = useOutcome(
    teams,
    outcome,
    is2Column,
    singleEvent,
    isLive,
    providerMatchId,
    gridView
  );
  const prevOdd = usePrevious(Number(outcome?.odd));
  const btnRef = useRef();
  const removeTimeout = useRef();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
  useEffect(() => {
    const clearClasses = () => {
      // Remove the animation classes
      if (btnRef.current.classList.contains('animation-green')) {
        btnRef.current.classList.remove('animation-green');
      }
      if (btnRef.current.classList.contains('animation-red')) {
        btnRef.current.classList.remove('animation-red');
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

        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-green');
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

        removeTimeout.current = setTimeout(() => {
          if (btnRef.current) {
            btnRef.current.classList.remove('animation-red');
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

  const isSameGameSelected = isSameGameMulti
    ? sameGameSelections?.some(
        (sel) => sel.matchMarketId === outcome?.matchMarketId && sel.outcomeId === outcome?.outcomeId
      )
    : false;

  const normalizeOutcomeId = (id) => (id === undefined || id === null ? '' : String(id));

  // Step 1: Get providerMarketId from the market
  const providerMarketId = market?.matchMarket?.providerMarketId || '';

  // Step 2: Get specifiers from the market
  const specifierKey = market?.matchMarket?.matchMarketSpecifier || null;

  // Step 3: Build the market key (providerMarketId + specifiers)
  const marketKey = `${providerMarketId}__${specifierKey}`;

  // Step 4: Get providerOutcomeId from the outcome
  const outcomeProviderId = normalizeOutcomeId(outcome?.providerOutcomeId);

  // Step 5: Find the matching market in availableSelectionMap using the market key
  const allowedSet =
    availableSelectionMap?.[marketKey] ||
    availableSelectionMap?.[`${providerMarketId}__`] ||
    availableSelectionMap?.[`${providerMarketId}__null`];

  // Step 6: Get the specific outcome from the allowedSet using providerOutcomeId
  const outcomeConstraint =
    allowedSet && typeof allowedSet.get === 'function'
      ? allowedSet.get(outcomeProviderId)
      : allowedSet?.[outcomeProviderId];

  // Step 7: Determine if unavailable
  // Mark as unavailable ONLY if ALL THREE match AND conflict is true:
  // 1. providerMarketId matches (part of marketKey)
  // 2. specifiers match (part of marketKey)
  // 3. providerOutcomeId matches (outcomeProviderId lookup)
  // AND outcomeConstraint.conflict === true
  const isUnavailable =
    isSameGameMulti &&
    sameGameSelections.length > 0 &&
    availableSelectionMap !== null &&
    outcomeConstraint !== undefined &&
    outcomeConstraint.conflict === true;

  const handleSameGameClick = () => {
    const outcomeName = getOddName(
      teams,
      outcome?.marketOutcome?.outcomeName?.en || getTypeEn(outcome?.type),
      outcome?.specialBetValue,
      is2Column,
      false
    );

    onSameGameToggle({
      marketName,
      outcomeName,
      odd: outcome?.odd,
      matchMarketId: outcome?.matchMarketId,
      outcomeId: outcome?.outcomeId,
      matchId: singleEvent?.matchId,
      outcome,
      market,
    });
  };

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
  return (
    <CustomButton
      buttonType="quaternary"
      fullWidth
      disabled={isSameGameMulti ? isUnavailable || isCbOddsLoading : quickBetError || isQuickBetLoading}
      ref={btnRef}
      onClick={() =>
        LockStatus
          ? outcome?.active &&
            (isSameGameMulti
              ? handleSameGameClick()
              : addOrRemoveToBetslip(
                  outcome,
                  singleEvent,
                  market,
                  getOddName(
                    teams,
                    outcome?.marketOutcome?.outcomeName?.en || getTypeEn(outcome?.type),
                    outcome?.specialBetValue,
                    is2Column,
                    false
                  ),
                  marketName,
                  isMobileScreen,
                  providerMatchId,
                  isActive,
                  isLive,
                  isSameGameMulti
                ))
          : isSameGameMulti
            ? handleSameGameClick()
            : addOrRemoveToBetslip(
                outcome,

                singleEvent,
                market,
                getOddName(
                  teams,
                  outcome?.marketOutcome?.outcomeName?.en || getTypeEn(outcome?.type),
                  outcome?.specialBetValue,
                  is2Column,
                  false
                ),
                marketName,
                isMobileScreen,
                providerMatchId,
                isActive,
                isLive,
                isSameGameMulti
              )
      }
      key={outcome?.outcomeId}
      className={`odds-btn ${isSameGameMulti ? '' : isQuickBetLoading || isActive || quickBetError ? 'bet-place' : ''} ${
        isSameGameSelected ? 'bet-place' : ''
      } ${isUnavailable ? 'unavailable' : ''}`}
    >
      {!isQuickBetLoading ? (
        quickBetError ? (
          <CloseXIcon />
        ) : (
          <>
            <Typography component="span">{oddName}</Typography>
            <Typography component="span" className="odds-value-text">
              {isUnavailable ? (
                'Unavailable'
              ) : LockStatus ? (
                outcome?.active && isMarketActive ? (
                  <OutcomeValue oddValue={outcome?.odd} />
                ) : (
                  <LockIcon />
                )
              ) : (
                <OutcomeValue oddValue={outcome?.odd} />
              )}
            </Typography>
          </>
        )
      ) : (
        <ThreeDotLoader />
      )}
    </CustomButton>
  );
};

export default memo(Outcome);
