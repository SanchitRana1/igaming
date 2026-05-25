/* eslint-disable react-refresh/only-export-components */
import React, { memo, useEffect, useRef } from 'react';
import { Box, CircularProgress, Typography, useMediaQuery, useTheme } from '@mui/material';
import { formatMarketName } from '../../../../helpers/sportsBookHelper';
import { addOrRemoveToBetslip } from '../../../../helpers/store-operations';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import OutcomeValue from '../../shared/OutcomeValue';
import usePrevious from '../hooks/usePrevious';
import useOutcome from '../hooks/useOutcome';
import CloseXIcon from '../../../../assets/icons/Close-X';
// import LockIcon from '../../../../assets/icons/Lock';
const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

const Outcome = ({ t, outcome, is2Column, index, match, market, betStatus, isLive, teamName, providerMatchId }) => {
  const { isActive, oddName, isQuickBetLoading, quickBetError } = useOutcome(
    teamName,
    outcome,
    is2Column,
    match,
    isLive,
    providerMatchId
  );
  const prevOdd = usePrevious(Number(outcome?.odd));
  const btnRef = useRef();
  const removeTimeout = useRef();
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));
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

  if ((is2Column && index >= 2) || index >= 3) {
    return null;
  }
  // if (SPORT_ID_DRAW_OUTCOME.includes(match?.sport?.providerSportId) && oddName === 'draw') {
  //   return (
  //     <Typography variant="subtitle1" key={outcome?.outcomeId}>
  //       —
  //     </Typography>
  //   );
  // }
  const isOutright = match?.isMatch === false;
  const isOutcomeActive = outcome?.active === true || outcome?.active === 1 || outcome?.active === '1';
  const isOutcomeAvailable = isOutcomeActive && betStatus && market?.status === 'active';

  if (isOutright && !isOutcomeAvailable) {
    return null;
  }

  if (LockStatus) {
    return isOutcomeAvailable ? (
      <CustomButton
        buttonType="quaternary"
        fullWidth
        disabled={quickBetError || isQuickBetLoading}
        ref={btnRef}
        key={outcome?.outcomeId}
        className={`odds-btn ${isQuickBetLoading || isActive || quickBetError ? 'bet-place' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          addOrRemoveToBetslip(
            outcome,
            match,
            market,
            oddName,
            formatMarketName(
              market?.matchMarket?.marketName?.en,
              market?.matchMarket?.specifier || '',
              market?.outcome?.specialBetValue,
              match?.teams
            ),
            isMobileScreen,
            providerMatchId,
            isActive,
            isLive
          );
        }}
      >
        {!isQuickBetLoading ? (
          quickBetError ? (
            // <>X</>
            <Box className="error-icon-box">
              <CloseXIcon />
            </Box>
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
      <CustomButton
        fullWidth
        buttonType="quaternary"
        key={outcome?.outcomeId}
        className="locked-market-btn odds-btn"
        disabled
      >
        {t('suspended')}
        {/* <LockIcon /> */}
      </CustomButton>
    );
  }

  return (
    <CustomButton
      buttonType="quaternary"
      fullWidth
      disabled={quickBetError || isQuickBetLoading}
      ref={btnRef}
      key={outcome?.outcomeId}
      className={`odds-btn ${isQuickBetLoading || isActive || quickBetError ? 'bet-place' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        addOrRemoveToBetslip(
          outcome,
          match,
          market,
          oddName,
          formatMarketName(
            market?.matchMarket?.marketName?.en,
            market?.matchMarket?.specifier || '',
            null,
            match?.teams
          ),
          isMobileScreen,
          providerMatchId,
          isActive,
          isLive
        );
      }}
    >
      {!isQuickBetLoading ? (
        quickBetError ? (
          <Box className="error-icon-box">
            <CloseXIcon />
          </Box>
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
  );
};

export default memo(Outcome);
