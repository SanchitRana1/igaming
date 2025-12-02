import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import Match from '../../Home/Matches/Match';
import { getTournamentEventStart } from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
// import CustomSkeleton from '../../../../components/Common_UI/CustomSkeleton';

const Matches = ({ matches = {}, loading = false, filterType, tab, sportId }) => {
  const { i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [expandedPanels, setExpandedPanels] = useState(() => {
    const initialState = {};
    // Open the main country accordion by default
    // initialState[`panel_country_${matches?.countryId}`] = true;

    // Open the first tournament accordion by default
    matches?.Tournaments?.forEach((tournament) => {
      initialState[`panel_${tournament?.tournamentId}`] = false;
    });

    return initialState;
  });

  const { tournamentLoading } = useSelector((state) => state.sportsbook.sport || {});

  const handleViewAllPage = (countryId, tournament) => {
    navigate(`/sportsbook/${sportId}/${countryId}/${tournament?.tournamentId}`);
  };

  const handleToggle = (panelId, tournament, shouldFetch) => {
    const tournamentId = tournament?.tournamentId;

    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId],
    }));

    if ((!tournament?.matches || tournament?.matches?.length === 0) && shouldFetch) {
      const payload = { tournamentId };
      if (tab === 2) payload.isMatch = false;
      dispatch(getTournamentEventStart(payload));
    }
  };

  const handleLoadMoreMatchesClick = (tournament) => {
    const payload = {
      tournamentId: tournament.tournamentId,
      page: tournament.currentPage + 1,
    };
    if (tab === 2) payload.isMatch = false;
    dispatch(getTournamentEventStart(payload));
  };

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
                      onClick={() => handleViewAllPage(matches?.countryId, tournament)}
                    >
                      {tournament?.tournamentName?.[i18n.language] || tournament?.tournamentName?.en}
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
                        titleText={tournament?.tournamentName?.[i18n.language] || tournament?.tournamentName?.en}
                        // count={tournament?.matchCount}
                        accordionContent={
                          isLoading ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                              <ThreeDotLoader size={32} />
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
                            <DataNotFound label="No Matches Found" />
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
