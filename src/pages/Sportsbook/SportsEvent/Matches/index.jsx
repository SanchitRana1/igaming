import React, { useState } from 'react';
import { Box, CircularProgress, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import Match from '../../Home/Matches/Match';
import { getTournamentEventStart } from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Matches = ({ matches = {}, loading = false, filterType, tab, sportId }) => {
  const { i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [expandedPanels, setExpandedPanels] = useState(() => {
    const initialState = {};
    matches?.Tournaments?.forEach((tournament) => {
      initialState[`panel_${tournament?.tournamentId}`] = false;
    });
    return initialState;
  });

  const { tournamentLoading } = useSelector((state) => state.sportsbook.sport || {});
  const handleViewAllPage = (tournamentId) => {
    navigate(`/sportsbook/${sportId}/${tournamentId}`);
  };
  const handleToggle = (panelId, tournament, shouldFetch) => {
    const tournamentId = tournament?.tournamentId;

    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId],
    }));
    if ((!tournament?.matches || tournament?.matches?.length === 0) && shouldFetch) {
      dispatch(getTournamentEventStart({ tournamentId }));
    }
  };

  const handleLoadMoreMatchesClick = (tournament) => {
    dispatch(getTournamentEventStart({ tournamentId: tournament.tournamentId, page: tournament.currentPage + 1 }));
  };

  // useEffect(() => {
  //   matches?.Tournaments?.forEach((tournament) => {
  //     const panelId = `panel_${tournament?.tournamentId}`;
  //     if (tournament?.matches?.length > 0 && !expandedPanels[panelId]) {
  //       setExpandedPanels((prev) => ({
  //         ...prev,
  //         [panelId]: prev[panelId],
  //       }));
  //     }
  //   });
  // }, [matches?.Tournaments]);

  const countryPanelId = `panel_country_${matches?.countryId}`;

  return (
    <>
      {matches?.Tournaments?.length > 0 ? (
        <CustomAccordion
          panelId={countryPanelId}
          expanded={!!expandedPanels[countryPanelId]}
          onChange={() => handleToggle(countryPanelId, null, false)}
          titleText={matches?.countryName?.[i18n?.language || 'en']}
          accordionContent={
            <Box className="child-accordion-box">
              {tab === 3 ? (
                <Box className="btn-box" display="flex" gap={2}>
                  {matches.Tournaments.map((tournament) => (
                    <CustomButton
                      buttonType="tertiary"
                      key={tournament.tournamentId}
                      onClick={() => handleViewAllPage(tournament.tournamentId)}
                    >
                      {tournament?.tournamentName?.[i18n.language]}
                    </CustomButton>
                  ))}
                </Box>
              ) : (
                matches.Tournaments.map((tournament) => {
                  const tournamentPanelId = `panel_${tournament?.tournamentId}`;
                  const isLoading = tournamentLoading[tournament.tournamentId];

                  return (
                    <React.Fragment key={tournament.tournamentId}>
                      <CustomAccordion
                        panelId={tournamentPanelId}
                        expanded={!!expandedPanels[tournamentPanelId]}
                        onChange={() => handleToggle(tournamentPanelId, tournament, true)}
                        titleText={tournament?.tournamentName?.[i18n.language]}
                        count={tournament?.matchCount}
                        accordionContent={
                          isLoading ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                              <CircularProgress size={32} />
                            </Box>
                          ) : tournament?.matches?.length > 0 ? (
                            <Match
                              filterType={filterType}
                              handleLoadMoreClick={() => {
                                handleLoadMoreMatchesClick(tournament);
                              }}
                              matchArray={tournament?.matches}
                              loadMoreButtonDisabled={Number(tournament.matchCount) <= tournament?.matches.length}
                              loadMoreButtonLoading={tournament?.loadMoreBtnLoading}
                            />
                          ) : (
                            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>No Matches Found</Box>
                          )
                        }
                      />
                    </React.Fragment>
                  );
                })
              )}
            </Box>
          }
        />
      ) : null}

      {!loading && (!matches?.Tournaments || matches.Tournaments.length === 0) && (
        <Grid lg={12} sm={12} container justifyContent="center">
          {/* <NoDataFound tKey="SBhome.MATCHES_NOT_FOUND" /> */}
        </Grid>
      )}
    </>
  );
};

export default Matches;
