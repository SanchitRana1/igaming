import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import SportsbookOddsWrapper from '../../../../components/Common_Sections/SportsbookOddsSection/style';
import Match from '../../Home/Matches/Match';
import MatchLoader from '../../SingleEvent/Match/MatchLoader';
// import MatchLoaderCard from '../../Home/Matches/MatchLoaderCard';

const Matches = ({ matches = {}, loading = false, filterType, handleTournaments }) => {
  // const isMobile = useMediaQuery('(max-width: 767px)');
  const { i18n } = useTranslation();

  const [expandedPanels, setExpandedPanels] = useState(() => {
    const initialState = {};
    matches?.Tournaments?.forEach((tournament) => {
      initialState[`panel_${tournament?.tournamentId}`] = true;
    });
    return initialState;
  });

  const handleToggle = (panelId, tournament, isfetch) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId],
    }));
    if (tournament?.matches?.length > 0) return;
    if (isfetch) {
      const id = tournament?.tournamentId;
      handleTournaments(id);
    }
  };

  const countryPanelId = `panel_country_${matches?.countryId}`;

  return (
    <>
      {/* {loading &&
        [...Array(isMobile ? 4 : 12).keys()].map((item) => (
          <MatchLoaderCard key={item} />
        ))} */}

      {matches?.Tournaments?.length > 0 ? (
        <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
          <CustomAccordion
            panelId={countryPanelId}
            expanded={!!expandedPanels[countryPanelId]}
            onChange={() => handleToggle(countryPanelId)}
            titleText={matches?.countryName?.en}
            accordionContent={matches?.Tournaments.map((tournament) => {
              const tournamentPanelId = `panel_${tournament?.tournamentId}`;

              return (
                <Box key={tournament.tournamentId} className="sportsbook-odds-section">
                  <Box className="sportsbook-odds-wrap">
                    <Box className="sportsbook-odds-box">
                      <CustomAccordion
                        panelId={tournamentPanelId}
                        // expanded={!!expandedPanels[tournamentPanelId]}
                        onChange={() => handleToggle(tournamentPanelId, tournament, true)}
                        titleText={tournament?.tournamentName?.[i18n.language]}
                        accordionContent={
                          loading ? <MatchLoader /> : <Match filterType={filterType} matchArray={tournament?.matches} />
                        }
                      />
                    </Box>
                  </Box>
                </Box>
              );
            })}
          />
        </SportsbookOddsWrapper>
      ) : null}

      {/* No Data */}
      {!loading && (!matches?.Tournaments || matches.Tournaments.length === 0) && (
        <Grid lg={12} sm={12} container justifyContent="center">
          {/* <NoDataFound tKey="SBhome.MATCHES_NOT_FOUND" /> */}
        </Grid>
      )}
    </>
  );
};

export default Matches;
