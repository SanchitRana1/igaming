import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getFormattedOutcomes } from '../../../../helpers/sportsBookHelper';
import { navigateToPage } from '../../../../helpers/store-operations';
import Outcome from './Outcome';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Markets = ({ match, betStatus, isLive, market, key }) => {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  // const { is2Column } = checkIs2Column(market?.matchMarket?.specifier);
  const outcomes = getFormattedOutcomes(market?.outcome, false, false);
  // const outcomeSpecifier = market?.outcome?.[ market.outcome.length - 1 ]?.specialBetValue || '';
  // const marketName = formatMarketName(market?.matchMarket?.marketName?.en, market?.matchMarket?.specifier?.[0] || null, outcomeSpecifier);
  return (
    <>
      <Box className="odds-market-name-box">
        <Divider />
        <Typography variant="h6" className="odds-market-name">
          {market?.matchMarket?.marketName?.en}
        </Typography>
        <Divider />
      </Box>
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
              // outcomeSpecifier={outcomeSpecifier}
              betStatus={betStatus}
              isLive={isLive}
            />
          ))
        ) : (
          <CustomButton
            buttonType="quaternary"
            fullWidth
            onClick={(e) => {
              e.stopPropagation();
              navigateToPage(
                '/sportsbook/event',
                {
                  matchId: match.matchId,
                  isLive: !!match?.isLive,
                  providerMatchId: match?.providerMatchId,
                },
                navigate
              );
            }}
            className="all-market-btn odds-btn"
          >
            All markets
          </CustomButton>
        )}
      </Box>
    </>
  );
};

export default Markets;
