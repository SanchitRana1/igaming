import React, { useState } from 'react';
import { Box, Grid, useMediaQuery } from '@mui/material';
import Match from './Match';
import MatchLoaderCard from './MatchLoaderCard';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import SportsbookOddsWrapper from '../../../../components/Common_Sections/SportsbookOddsSection/style';

const Matches = ({ matches = [], loading = false, filterType }) => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [expandedPanels, setExpandedPanels] = useState(() => {
    const initialState = {};
    matches.forEach((match) => {
      initialState[`panel_Sportsbook_${match?.tournamentId}`] = true;
    });
    return initialState;
  });

  const handleToggle = (panelId) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId], // Toggle the clicked panel
    }));
  };
  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            {loading
              ? [...Array(isMobile ? 4 : 12).keys()].map(() => (
                  // <Grid key={item} lg={3} sm={12} md={4} padding={0.3} width="100%" item>
                  <MatchLoaderCard />
                  // </Grid>
                ))
              : null}

            {!loading ? (
              matches.map((match) => {
                const panelId = `panel_Sportsbook_${match?.tournamentId}`;
                return (
                  <React.Fragment key={panelId}>
                    <CustomAccordion
                      panelId={panelId}
                      expanded={!expandedPanels[panelId]}
                      onChange={() => handleToggle(panelId)}
                      titleText={match?.tournamentName?.en}
                      accordionContent={<Match filterType={filterType} matchArray={match?.matches} />}
                    />
                  </React.Fragment>
                );
              })
            ) : (
              <Grid lg={12} sm={12} container justifyContent="center">
                {/* <NoDataFound tKey="SBhome.MATCHES_NOT_FOUND" /> */}
              </Grid>
            )}
          </Box>
        </Box>
      </Box>
    </SportsbookOddsWrapper>
  );
};

export default Matches;
