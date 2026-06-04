/* eslint-disable no-unused-vars */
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
  rawMarketName,
  matches,
  isLive,
  isMarketActive,
  providerMatchId,
  gridView,
  isSameGameMulti,
  sameGameSelections,
  onSameGameToggle,
  isCbOddsLoading,
  availableSelectionMap,
  hasWinningMargin,
  customLabel,
  match,
  isOutright: isOutrightOverride,
}) => {
  const singleEvent = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const matchDetails = match || singleEvent;
  const teams = matchDetails?.teams || [];
  const { isActive, oddName, isQuickBetLoading, quickBetError } = useOutcome(
    teams,
    outcome,
    is2Column,
    matchDetails,
    isLive,
    providerMatchId,
    gridView
  );
  const prevOdd = usePrevious(Number(outcome?.odd));
  const resolvedOddName = customLabel || oddName;
  const displayOddName = React.useMemo(() => {
    if (customLabel) return customLabel;
    if (!(gridView && hasWinningMargin) || !resolvedOddName) return resolvedOddName;
    const lower = (resolvedOddName || '').toLowerCase();
    if (lower === 'draw' || lower.includes('draw')) return oddName;
    const byMatch = resolvedOddName.match(/\b(by\s+.+)$/i);
    return byMatch ? byMatch[1] : resolvedOddName;
  }, [customLabel, gridView, hasWinningMargin, oddName, resolvedOddName]);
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

  const urlParams = new URLSearchParams(window.location.search);
  const fromTab = urlParams.get('fromTab');
  const isOutright =
    typeof isOutrightOverride === 'boolean'
      ? isOutrightOverride
      : matchDetails?.isMatch === false || String(fromTab) === '2';
  const isOutcomeActive = outcome?.active === true || outcome?.active === 1 || outcome?.active === '1';
  const isOutcomeAvailable = isOutcomeActive && isMarketActive;

  // TEMP: Disable outrights hiding when outcome/market is inactive.
  // if (isOutright && !isOutcomeAvailable) {
  //   return null;
  // }

  const normalizeOutcomeId = (id) => (id === undefined || id === null ? '' : String(id));

  // Step 1: Get providerMarketId from the market
  const providerMarketId = market?.matchMarket?.providerMarketId || '';

  // Step 2: Get specifiers from the market and adjust if needed
  let specifierKey = market?.matchMarket?.matchMarketSpecifier ?? '';

  // Step 2.1: For markets with threshold values (like total goals), replace placeholder with actual value
  // The cbOdds API uses actual values (total=0.5, total=1.5) but the market stores generic placeholders (total=1)
  if (specifierKey && (outcome?.specialBetValue || oddName)) {
    // Extract just the numeric value (0.5, 1.5, 2.5, etc.)
    const thresholdValue = outcome?.specialBetValue || oddName;
    // Extract numeric value if it's embedded in a string like "total=0.5" or just use it if it's already a number
    const numericValue = String(thresholdValue).match(/[\d.]+$/)?.[0] || thresholdValue;
    // Replace patterns like "total=1" with "total=0.5" using the extracted numeric value
    specifierKey = specifierKey.replace(/=[\d.]+/g, `=${numericValue}`);
  }

  // Step 3: Build the market key (providerMarketId + specifiers)
  const marketKey = `${providerMarketId}__${specifierKey}`;

  // Step 4: Get providerOutcomeId from the outcome
  const outcomeProviderId = normalizeOutcomeId(outcome?.providerOutcomeId);

  // Step 5: Find the matching market in availableSelectionMap using the market key
  const allowedSet = availableSelectionMap?.[marketKey];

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
    Boolean(outcomeConstraint?.conflict) === true;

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
      matchId: matchDetails?.matchId,
      outcome,
      market,
      // Store raw multi-language data for language switching
      rawMarketName,
      rawOutcomeName: outcome?.marketOutcome?.outcomeName || outcome?.type,
      matches,
    });
  };

  if (
    SPORT_ID_DRAW_OUTCOME.includes(matchDetails?.sport?.providerSportId) &&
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
                  matchDetails,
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

                matchDetails,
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
            <Typography component="span">{displayOddName}</Typography>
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
