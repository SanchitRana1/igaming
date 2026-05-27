import { Box, Collapse, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import i18next from 'i18next';
// import { CloseXIcon, LockIcon } from '../../../../../assets/icons';
import { useTranslation } from 'react-i18next';
import { addStakeInBet, removeOddfromBetslip } from '../../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { validateBetAmountWithDecimal } from '../../../../../utils/formValidation';
import OutcomeValue from '../../../../../pages/Sportsbook/shared/OutcomeValue';
import BetField from './BetField';
import usePrevious from '../../../../../pages/Sportsbook/Home/hooks/usePrevious';
import BetSlipCardWrapper from '../../../BetSlip/components/BetSlipCard/style';
import CloseXIcon from '../../../../../assets/icons/Close-X';
import CustomButtonIcon from '../../../../Common_UI/CustomButton/CustomButtonIcon';
// import LockIcon from '../../../../../assets/icons/Lock';
import { navigateToPage } from '../../../../../helpers/store-operations';
// import BetslipError from '../../../../Common_UI/BetslipError';
// import { navigateToPage } from '../../../../../helpers/store-operations';

const Bet = ({ outcome, tabValue, isCombo, outcomeIndex, isRecent }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const prevOdd = usePrevious(Number(outcome?.odds));
  const [oddChanged, setOddChanged] = useState(false);
  const timer = useRef();
  const { matchId, isLive, providerMatchId } = outcome;
  const isSameGameMultiBet = outcome?.isSameGameMulti && Array.isArray(outcome?.cbLegs) && outcome.cbLegs.length > 0;
  const sportIconMap = useSelector((state) => state?.sportsbook?.matches?.sportIconMap || {});
  const [hasSportIconError, setHasSportIconError] = useState(false);
  const { t } = useTranslation();

  let fallbackSportIconUrl = sportIconMap?.[String(outcome?.sportId)] || '';
  if (!fallbackSportIconUrl && (String(outcome?.sportId) === '176' || String(outcome?.sportId) === '1')) {
    fallbackSportIconUrl = 'https://betski-stage-storage.s3.us-east-1.amazonaws.com/sports/pC0xhP21gT.svg';
  }
  const sportIconUrl = !hasSportIconError ? outcome?.sportIconUrl || fallbackSportIconUrl : fallbackSportIconUrl;

  // Helper function to get text in current language
  const getLocalizedText = (data, fallback = '') => {
    if (!data) return fallback;
    if (typeof data === 'string') return data;
    if (typeof data === 'object') {
      return data[i18next.language] || data.en || fallback;
    }
    return fallback;
  };

  // Get localized team names first
  const homeTeam = getLocalizedText(outcome.homeTeamData, outcome.homeTeam);
  const awayTeam = getLocalizedText(outcome.awayTeamData, outcome.awayTeam);

  // Helper function to replace all placeholders
  const replaceAllPlaceholders = (text) => {
    if (!text || typeof text !== 'string') return text;
    let result = text;

    // Replace team placeholders
    result = result.replaceAll('{$competitor1}', homeTeam || '').replaceAll('{$competitor2}', awayTeam || '');

    if (outcome?.specialBetValue) {
      const pairs = outcome.specialBetValue.split('|');
      pairs.forEach((pair) => {
        const [key, value] = pair.split('=');
        if (key && value) {
          result = result.replaceAll(`{${key}}`, value);
          result = result.replaceAll(`{!${key}}`, value);
          result = result.replaceAll(`{%${key}}`, value);
        }
      });
    }

    // Remove any remaining placeholders (hcp, total, etc.) - these should already be replaced
    // but in case they're not, we'll strip the curly braces
    result = result.replaceAll(/\{[^}]*\}/g, '');

    return result;
  };

  // Get localized text and replace placeholders
  // For market name: use raw data with language support
  let marketName = getLocalizedText(outcome.marketNameData, outcome.marketName);
  marketName = replaceAllPlaceholders(marketName);

  let tournamentName = getLocalizedText(outcome.tournamentNameData, outcome.tournamentName);
  tournamentName = replaceAllPlaceholders(tournamentName);

  // For outcome type: prefer the already-formatted outcomeType over raw data
  // The outcomeType should already have all placeholders (hcp, total, etc.) replaced
  let outcomeType = outcome.outcomeType || getLocalizedText(outcome.outcomeTypeData, '');
  // Only replace team placeholders if they exist
  if (outcomeType.includes('{$competitor')) {
    outcomeType = replaceAllPlaceholders(outcomeType);
  }
  const matchLabel = [homeTeam, awayTeam].filter(Boolean).join(' - ');
  const headingText = matchLabel || tournamentName;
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

  useEffect(() => {
    setHasSportIconError(false);
  }, [outcome?.sportIconUrl, outcome?.sportId]);

  const addStake = (e, index, bet, displayInFiat) => {
    const value = e.target.value;
    if (validateBetAmountWithDecimal(value)) {
      dispatch(addStakeInBet({ stake: value, index, odd: bet, displayInFiat }));
    }
  };
  const removeOdd = (index, bet, isRecentFlag = false) => {
    dispatch(removeOddfromBetslip({ index, betDetails: bet, isRecent: isRecentFlag }));
  };

  return (
    <BetSlipCardWrapper className={`bet-slip-card ${isCombo ? false : outcome.error ? 'error' : ''}`}>
      <Box className="card-header">
        {sportIconUrl ? (
          <img
            src={sportIconUrl}
            alt={t('betsDetails.sportIcon')}
            className="sport-icon"
            onError={() => setHasSportIconError(true)}
          />
        ) : null}
        {outcome?.isLive ? (
          <Typography component="span" className="live-label">
            {t('live')}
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
          {headingText || ''}
        </Typography>
        <CustomButtonIcon onClick={() => removeOdd(outcomeIndex, outcome, isRecent)} className="close-btn">
          <CloseXIcon />
        </CustomButtonIcon>
      </Box>

      <Box className="card-body">
        {!isSameGameMultiBet ? (
          <Typography component="span" className="label-text">
            {marketName || ''}
          </Typography>
        ) : null}

        <Box className="winner-team-box">
          <Typography variant="h6" className="winner-team-name">
            {isSameGameMultiBet
              ? ''
              : `${outcomeType}` === '1'
                ? homeTeam || ''
                : `${outcomeType}` === '2'
                  ? awayTeam || ''
                  : outcomeType?.includes('{$competitor1}') || outcomeType?.includes('{$competitor2}')
                    ? outcomeType?.replace('{$competitor1}', homeTeam || '')?.replace('{$competitor2}', awayTeam || '')
                    : outcomeType || ''}
          </Typography>
          {isSameGameMultiBet ? (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {t('betDetails.totalOdds')}
              </Typography>
              <Typography component="span" className="winner-team-odd-text">
                <OutcomeValue oddValue={outcome?.odds} />
              </Typography>
            </Box>
          ) : (
            <>
              <Typography component="span" className="winner-team-odd-text">
                {outcome?.status && outcome?.marketStatus === 'active' ? (
                  <OutcomeValue oddValue={outcome?.odds} />
                ) : (
                  // <LockIcon fill="white" />
                  <Typography variant="subtitle2" className="suspended-text">
                    {t('suspended')}
                  </Typography>
                )}{' '}
              </Typography>
              {oddChanged ? (
                <Typography variant="subtitle2" className="odd-changed-msg">
                  {t('oddChanged')}
                </Typography>
              ) : null}
            </>
          )}
        </Box>

        {isSameGameMultiBet ? (
          <Box
            className="sgm-leg-list"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 0.5,
              mt: 1,
              p: 1,
              borderRadius: '8px',
              backgroundColor: 'rgba(255,255,255,0.04)',
              mb: 1,
            }}
          >
            {outcome.cbLegs.map((leg) => {
              // Get localized text for leg
              const getLegLocalizedText = (data, fallback = '') => {
                if (!data) return fallback;
                if (typeof data === 'string') return data;
                if (typeof data === 'object') {
                  return data[i18next.language] || data.en || fallback;
                }
                return fallback;
              };

              // Replace placeholders in leg names
              let legMarketName = getLegLocalizedText(leg.rawMarketName, leg.marketName) || 'Market';
              legMarketName = replaceAllPlaceholders(legMarketName);

              // For leg outcome name: prefer the already-formatted outcomeName
              let legOutcomeName = leg.outcomeName || getLegLocalizedText(leg.rawOutcomeName, '') || 'Selection';
              // Only replace team placeholders if they exist
              if (legOutcomeName.includes('{$competitor')) {
                legOutcomeName = replaceAllPlaceholders(legOutcomeName);
              }

              return (
                <Box key={`${leg.matchMarketId}-${leg.outcomeId}`} sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="body2" color="text.secondary" textTransform="capitalize">
                    {legMarketName}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }} textTransform="capitalize">
                      {legOutcomeName}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        ) : null}
      </Box>

      <Collapse orientation="vertical" in={tabValue === 0} unmountOnExit>
        <BetField addStake={addStake} index={outcomeIndex} bet={outcome} isRecent={isRecent} />
      </Collapse>
      {/* {!isCombo && outcome.error && <BetslipError message={outcome.error} variant="error" sx={{ mt: 0, mb: 1 }} />} */}
      <Collapse in={isCombo ? false : !!outcome.error} unmountOnExit>
        <Typography className="error-msg" variant="body2">
          {outcome.error || ''}&nbsp;
        </Typography>
      </Collapse>
    </BetSlipCardWrapper>
  );
};

export default Bet;
