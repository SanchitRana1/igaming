import React, { useState } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Match from './Match';
// import MatchLoaderCard from './MatchLoaderCard';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import SportsbookOddsWrapper from '../../../../components/Common_Sections/SportsbookOddsSection/style';
import {
  getLiveTournamentMatchesStart,
  getTournamentMatchesStart,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';

const Matches = ({ matches = [], filterType, isLive }) => {
  // const isMobile = useMediaQuery('(max-width: 767px)');
  const { t, i18n } = useTranslation();
  const [expandedPanels, setExpandedPanels] = useState(() => {
    const initialState = {};
    matches.forEach((match) => {
      initialState[`panel_Sportsbook_${match?.tournamentId}`] = true;
    });
    return initialState;
  });

  const selectedMarketView = useSelector((state) => state.sportsbook.setting.selectedMarketView);
  const dispatch = useDispatch();

  const handleToggle = (panelId) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId], // Toggle the clicked panel
    }));
  };

  const handleMoreMatchesClick = (tournamentId) => {
    const tournament = matches.find((match) => match.tournamentId === tournamentId);
    const matchPage = tournament?.matchPage ? Number(tournament?.matchPage) + 1 : 2;
    if (isLive) {
      dispatch(getLiveTournamentMatchesStart({ isLive: true, tournamentId, sportId: tournament?.sportId, matchPage }));
    } else {
      dispatch(
        getTournamentMatchesStart({
          isLive: false,
          tournamentId,
          matchPage,
          sportId: tournament?.sportId,
          marketId: selectedMarketView,
        })
      );
    }
  };
  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            {/* {loading
              ? [...Array(isMobile ? 4 : 12).keys()].map(() => (
                  // <Grid key={item} lg={3} sm={12} md={4} padding={0.3} width="100%" item>
                  // <MatchLoaderCard />
                  null
                  // </Grid>
                ))
              : null} */}

            {matches?.map((match) => {
              const panelId = `panel_Sportsbook_${match?.tournamentId}`;
              return (
                <React.Fragment key={panelId}>
                  <CustomAccordion
                    panelId={panelId}
                    expanded={!expandedPanels[panelId]}
                    onChange={() => handleToggle(panelId)}
                    titleText={
                      match?.tournamentName?.[i18n?.language] === 'LaLiga'
                        ? t('Laliga')
                        : match?.tournamentName?.[i18n?.language] || match?.tournamentName?.en
                    }
                    accordionContent={
                      <Match
                        filterType={filterType}
                        handleLoadMoreClick={() => {
                          handleMoreMatchesClick(match?.tournamentId);
                        }}
                        matchArray={match?.matches}
                        loadMoreButtonDisabled={match?.matches?.length >= Number(match.totalCount)}
                        loadMoreButtonLoading={match?.loadMoreBtnLoading}
                      />
                    }
                    // count={match?.totalCount}
                  />
                </React.Fragment>
              );
            })}
          </Box>
        </Box>
      </Box>
    </SportsbookOddsWrapper>
  );
};

export default Matches;
