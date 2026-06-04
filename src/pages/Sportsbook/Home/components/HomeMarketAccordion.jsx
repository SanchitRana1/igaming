import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import SportsbookOddsWrapper from '../../../../components/Common_Sections/SportsbookOddsSection/style';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
import TrophyIcon from '../../../../assets/icons/Trophy';
import MarketAccordian from '../../SingleEvent/Match/MarketAccordian';
import { checkIs2Column, formatMarketName } from '../../../../helpers/sportsBookHelper';
import { navigateToPage } from '../../../../helpers/store-operations';
import { getHomeMarketsStart } from '../../../../redux-saga/sportsbook/sport/sport.redux';

const MAX_OUTCOMES = 9;

const resolveFirstDefined = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== '');

const HomeMarketAccordion = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { homeMarkets, homeMarketsLoading } = useSelector((state) => state.sportsbook.sport);
  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    dispatch(getHomeMarketsStart());
  }, [dispatch]);

  const homeMarket = useMemo(() => {
    if (!homeMarkets || homeMarkets.length === 0) return null;
    return homeMarkets.find((market) => market?.homeMarket) || homeMarkets[0];
  }, [homeMarkets]);

  useEffect(() => {
    setShowAll(false);
  }, [homeMarket?.matchMarketId]);

  const activeOutcomes = useMemo(() => {
    const outcomes = homeMarket?.outcomes || [];
    // TEMP: Disable active-only filtering for outrights to test performance impact.
    // return outcomes.filter((outcome) => outcome?.active === true || outcome?.active === 1 || outcome?.active === '1');
    return outcomes;
  }, [homeMarket]);

  const visibleOutcomes = useMemo(() => {
    if (!activeOutcomes.length) return [];
    const rawOutcomes = showAll ? activeOutcomes : activeOutcomes.slice(0, MAX_OUTCOMES);
    return rawOutcomes.map((outcome) => ({
      ...outcome,
      messageNumber: outcome.messageNumber || Date.now(),
    }));
  }, [activeOutcomes, showAll]);

  const market = useMemo(() => {
    if (!homeMarket) return null;
    return {
      ...homeMarket,
      outcome: visibleOutcomes,
      matchMarket: {
        marketId: homeMarket?.marketId,
        providerMarketId: homeMarket?.providerMarketId,
        marketName: homeMarket?.marketName,
        specifier: homeMarket?.specifiers,
        matchMarketSpecifier: homeMarket?.specifiers,
      },
    };
  }, [homeMarket, visibleOutcomes]);

  const matchDetails = useMemo(
    () => ({
      matchId: homeMarket?.matchId,
      matchMarketId: homeMarket?.matchMarketId,
      providerMatchId: homeMarket?.providerMatchId,
      sportId: homeMarket?.sportId,
      tournamentId: homeMarket?.tournamentId,
      countryId: resolveFirstDefined(homeMarket?.countryId, homeMarket?.country?.countryId, homeMarket?.country?.id),
      tournamentName: 'FIFA World Cup',
      isMatch: false,
      teams: [],
      betStatus: true,
      country: {
        countryId: resolveFirstDefined(homeMarket?.countryId, homeMarket?.country?.countryId, homeMarket?.country?.id),
      },
      matchDate: resolveFirstDefined(homeMarket?.matchDate, homeMarket?.matchTime, homeMarket?.startTime),
    }),
    [homeMarket]
  );

  const marketName = useMemo(() => {
    if (!market?.matchMarket?.marketName) return '';
    const outcomeCount = market?.outcome?.length || 0;
    const outcomeSpecifier = outcomeCount ? market.outcome[outcomeCount - 1]?.specialBetValue || '' : '';
    return formatMarketName(
      market.matchMarket.marketName,
      market.matchMarket.specifier,
      outcomeSpecifier,
      matchDetails?.teams
    );
  }, [market, matchDetails?.teams]);

  const rawMarketName = market?.matchMarket?.marketName || market?.marketName || {};
  const headingText = useMemo(() => {
    if (!marketName) return t('sportsbook.outrights');
    const splitName = marketName.split('-');
    return splitName[0]?.trim() || marketName;
  }, [marketName, t]);

  if (homeMarketsLoading && !homeMarket) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <ThreeDotLoader size={32} />
      </Box>
    );
  }

  if (!homeMarket || activeOutcomes.length === 0 || !market) {
    return null;
  }

  const { is2Column, specifier } = checkIs2Column(market?.matchMarket?.specifier, market?.outcome?.length || 0);
  const betStatus =
    isConnectionActive === false ? false : homeMarket?.betStatus ? `${homeMarket.betStatus}` === '1' : true;
  const isMarketActive = market?.status === 'active' || market?.active === true || market?.active === 'true';
  const hasMoreOutcomes = activeOutcomes.length > MAX_OUTCOMES;
  const handleViewAll = () => {
    if (!homeMarket) return;
    navigateToPage(
      '/sportsbook/event',
      {
        matchId: homeMarket?.matchId,
        isLive: Boolean(homeMarket?.isLive),
        fromTab: 2,
        sportId: homeMarket?.sportId,
        tournamentId: homeMarket?.tournamentId,
        providerMatchId: homeMarket?.providerMatchId,
      },
      navigate
    );
  };

  return (
    <SportsbookOddsWrapper
      className="sportsbook-odds-wrapper"
      sx={{
        '& .MuiAccordion-root.accordion .accordion-body': {
          padding: 1,
        },
        '& .load-more-btn-box': {
          borderTop: '0 !important',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        },
        '& .load-more-btn-box .base-btn': {
          margin: '0 auto',
          backgroundColor: 'rgb(29, 55, 98) !important',
        },
      }}
    >
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            <Box className="heading-wrap">
              <Box className="heading-text-box">
                <Box className="icon-box">
                  <TrophyIcon />
                </Box>
                <Typography variant="h3" className="heading-text">
                  {headingText}
                </Typography>
              </Box>
              <Box className="heading-btn-box">
                <CustomButton buttonType="textButton" onClick={handleViewAll}>
                  {t('viewAll')}
                </CustomButton>
              </Box>
            </Box>
            <Box>
              <MarketAccordian
                market={market}
                isMarketActive={isMarketActive}
                isLive={Boolean(homeMarket?.isLive)}
                betStatus={betStatus}
                is2Column={is2Column}
                marketName={marketName}
                rawMarketName={rawMarketName}
                matches={matchDetails}
                specifier={specifier}
                index={0}
                providerMatchId={homeMarket?.providerMatchId}
                isOutright
                isFirstMarket
              />
            </Box>
            {hasMoreOutcomes && (
              <Box className="load-more-btn-box">
                <CustomButton buttonType="quaternary" onClick={() => setShowAll((prev) => !prev)}>
                  {showAll ? t('showLess') : t('loadMore')}
                </CustomButton>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </SportsbookOddsWrapper>
  );
};

export default HomeMarketAccordion;
