import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { getFormattedOutcomes } from '../../../../helpers/sportsBookHelper';
import Outcome from './Outcome';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import LockIcon from '../../../../assets/icons/Lock';

const Markets = ({ match, betStatus, isLive, market, key, teamName, providerMatchId, isHome, sportName }) => {
  const { i18n } = useTranslation();
  const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

  // const { is2Column } = checkIs2Column(market?.matchMarket?.specifier);
  const outcomes = getFormattedOutcomes(market?.outcome, false, false);
  // const outcomeSpecifier = market?.outcome?.[ market.outcome.length - 1 ]?.specialBetValue || '';
  // const marketName = formatMarketName(market?.matchMarket?.marketName?.en, market?.matchMarket?.specifier?.[0] || null, outcomeSpecifier);
  return (
    <>
      {!isHome && (
        <Box className="odds-market-name-box">
          <Divider />
          <Typography variant="h6" className="odds-market-name">
            {sportName?.en === 'Soccer'
              ? market?.matchMarket?.marketName?.en === '1x2'
                ? 'Winner'
                : market?.matchMarket?.marketName?.en
              : market?.matchMarket?.marketName?.en}
          </Typography>
          <Divider />
        </Box>
      )}
      {LockStatus ? (
        <Box className="odds-btn-box">
          {market && market.status === 'active' && outcomes?.length ? (
            outcomes.map((odd, index) => (
              <Outcome
                key={`${odd.outcomeId}-${odd.providerOutcomeId}-${odd.matchMarketId}-${key}-${index}`}
                outcome={odd}
                is2Column={false}
                index={index}
                i18n={i18n}
                match={match}
                market={market}
                teamName={teamName}
                providerMatchId={providerMatchId}
                // outcomeSpecifier={outcomeSpecifier}
                betStatus={betStatus}
                isLive={isLive}
              />
            ))
          ) : (
            <CustomButton fullWidth buttonType="quaternary" className="locked-market-btn odds-btn" disabled>
              <LockIcon />
            </CustomButton>
          )}
        </Box>
      ) : (
        <Box className="odds-btn-box">
          {outcomes.map((odd, index) => (
            <Outcome
              key={`${odd.outcomeId}-${odd.providerOutcomeId}-${odd.matchMarketId}-${key}-${index}`}
              outcome={odd}
              is2Column={false}
              index={index}
              i18n={i18n}
              match={match}
              market={market}
              teamName={teamName}
              providerMatchId={providerMatchId}
              // outcomeSpecifier={outcomeSpecifier}
              betStatus={betStatus}
              isLive={isLive}
            />
          ))}
        </Box>
      )}
    </>
  );
};

export default Markets;
