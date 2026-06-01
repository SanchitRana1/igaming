import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import Match from '../../Home/Matches/Match';
import PopperSearchContentMarkets from '../../Home/PopperSearchContent/components/PopperSearchContentMarkets';
import PopperSearchContentWrapper from '../../Home/PopperSearchContent/style';
import { getTournamentEventStart } from '../../../../redux-saga/sportsbook/sport/sport.redux';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
// import CustomSkeleton from '../../../../components/Common_UI/CustomSkeleton';

const EARTH_FLAG_SRC = '/assets/images/stock-images/country-flags/earth-icon.svg';

const Matches = ({ matches = {}, loading = false, filterType, tab, sportId, sportName }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tournamentId: routeTournamentId } = useParams();
  const currentLang = i18n.language.split('-')[0];

  const [expandedPanels, setExpandedPanels] = useState(() => {
    const initialState = {};
    // Open the main country accordion by default if viewing a specific tournament
    if (routeTournamentId) {
      initialState[`panel_country_${matches?.countryId}`] = true;
    }

    // Open matching tournament accordion by default
    matches?.Tournaments?.forEach((tournament) => {
      const panelId = `panel_${tournament?.tournamentId}`;
      initialState[panelId] = routeTournamentId && String(tournament?.tournamentId) === String(routeTournamentId);
    });

    return initialState;
  });

  useEffect(() => {
    if (routeTournamentId) {
      setExpandedPanels((prev) => ({
        ...prev,
        [`panel_country_${matches?.countryId}`]: true,
        [`panel_${routeTournamentId}`]: true,
      }));
    }
  }, [routeTournamentId, matches?.countryId]);

  const { tournamentLoading } = useSelector((state) => state.sportsbook.sport || {});
  const selectedMarketView = useSelector((state) => state.sportsbook.setting.selectedMarketView);
  const tournamentFilterRef = useRef({});

  const countryFlagSrc =
    matches?.flagUrl ||
    matches?.countryFlagUrl ||
    matches?.countryFlag ||
    matches?.country?.flagUrl ||
    matches?.Country?.flagUrl;
  const countryDisplayName =
    matches?.countryName?.[i18n?.language || 'en'] || matches?.countryName?.en || matches?.countryName;
  const sportDisplayName =
    sportName || matches?.sportName?.[i18n?.language || 'en'] || matches?.sportName?.en || matches?.sportName;

  const buildBreadcrumbItems = (tournament, match) => {
    const tournamentName = tournament?.tournamentName?.[i18n?.language || 'en'] || tournament?.tournamentName?.en || '';
    const countryId = matches?.countryId || matches?.country?.countryId;
    const tournamentId = tournament?.tournamentId;

    const outrightHref = match?.matchId
      ? `/sportsbook/event?matchId=${match.matchId}&isLive=${`${match?.status}` === '1' && match?.isLive}${match?.providerMatchId ? `&providerMatchId=${match.providerMatchId}` : ''}&fromTab=2&sportId=${sportId || ''}&tournamentId=${tournamentId || ''}`
      : `/sportsbook/${sportId}/${countryId || ''}/${tournamentId || ''}?tab=2`;

    return [
      { label: sportDisplayName || '', href: `/sportsbook/${sportId}?tab=1` },
      { label: countryDisplayName || '', href: `/sportsbook/${sportId}/${countryId || ''}?tab=1` },
      {
        label: tournamentName,
        href: `/sportsbook/${sportId}/${countryId || ''}/${tournamentId || ''}?tab=1`,
      },
      { label: t('sportsbook.outrights'), href: outrightHref },
    ].filter((item) => item.label);
  };

  const handleViewAllPage = (countryId, tournament) => {
    navigate(`/sportsbook/${sportId}/${countryId}/${tournament?.tournamentId}?tab=1`);
  };

  const fetchTournamentData = useCallback(
    (tournamentId, options = {}) => {
      if (!tournamentId) return;
      const { page, replaceExisting, totalPage } = options;
      const numericPage = page ? Number(page) : undefined;
      const numericTotalPage = totalPage ? Number(totalPage) : 0;
      const isInitialRequest = !numericPage;
      if (isInitialRequest && tournamentLoading?.[tournamentId]) {
        return;
      }
      if (numericPage && numericTotalPage && numericPage > numericTotalPage) {
        return;
      }
      const payload = { tournamentId, isMatch: true };
      if (tab === 2) payload.isMatch = false;
      if (selectedMarketView) payload.marketId = selectedMarketView;
      if (numericPage) payload.page = numericPage;
      const shouldReplace = replaceExisting ?? isInitialRequest;
      if (shouldReplace) {
        payload.shouldReplace = true;
      }
      dispatch(getTournamentEventStart(payload));

      if (shouldReplace) {
        tournamentFilterRef.current[tournamentId] = selectedMarketView ?? '__ALL__';
      }
    },
    [dispatch, tab, selectedMarketView, tournamentLoading]
  );

  const handleToggle = (panelId, tournament, shouldFetch) => {
    const tournamentId = tournament?.tournamentId;
    const isExpanding = !expandedPanels[panelId];

    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId],
    }));

    if (!shouldFetch || !isExpanding) return;

    const currentFilterKey = selectedMarketView ?? '__ALL__';
    const hasMatches = Array.isArray(tournament?.matches) && tournament.matches.length > 0;
    const alreadyFetchedForFilter = tournamentFilterRef.current[tournamentId] === currentFilterKey;

    if (!hasMatches || !alreadyFetchedForFilter) {
      fetchTournamentData(tournamentId, { replaceExisting: true });
    }
  };

  const handleLoadMoreMatchesClick = (tournament) => {
    const currentPage = Number(tournament?.currentPage) || 1;
    const totalPage = Number(tournament?.totalPage) || 0;
    if (totalPage && currentPage >= totalPage) return;
    const nextPage = currentPage + 1;
    fetchTournamentData(tournament.tournamentId, { page: nextPage, totalPage });
  };

  useEffect(() => {
    const currentFilterKey = selectedMarketView ?? '__ALL__';
    const openTournaments = matches?.Tournaments?.filter((tournament) => {
      const panelId = `panel_${tournament?.tournamentId}`;
      return expandedPanels[panelId];
    });

    if (!openTournaments || openTournaments.length === 0) return;

    openTournaments.forEach((tournament) => {
      if (tournamentFilterRef.current[tournament.tournamentId] === currentFilterKey) return;
      fetchTournamentData(tournament.tournamentId, { replaceExisting: true });
    });
  }, [selectedMarketView, matches?.Tournaments, expandedPanels, fetchTournamentData]);

  const countryPanelId = `panel_country_${matches?.countryId}`;

  return (
    <>
      {matches?.Tournaments?.length > 0 ? (
        <CustomAccordion
          panelId={countryPanelId}
          expanded={!!expandedPanels[countryPanelId]}
          onChange={() => handleToggle(countryPanelId, null, false)}
          titleText={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                component="span"
                sx={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <img
                  src={countryFlagSrc || EARTH_FLAG_SRC}
                  alt="flag"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'none',
                    // border: countryFlagSrc ? '1px solid #fff' : 'none',
                  }}
                />
              </Box>
              <Box component="span">{countryDisplayName}</Box>
            </Box>
          }
          accordionContent={
            <Box className="child-accordion-box">
              {tab === 3 ? (
                <Box className="btn-box" display="flex" gap={1} flexWrap="wrap">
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
                            tab === 2 ? (
                              <PopperSearchContentWrapper className="popper-search-content-wrapper">
                                {tournament.matches.map((match) => {
                                  const tournamentName =
                                    tournament?.tournamentName?.[i18n?.language || 'en'] ||
                                    tournament?.tournamentName?.en ||
                                    '';
                                  const matchStatus =
                                    match?.matchStatus?.[currentLang] ||
                                    match?.matchStatus?.[i18n?.language] ||
                                    match?.matchStatus?.en ||
                                    '';
                                  const rawMatchName =
                                    typeof match?.matchName === 'string'
                                      ? match?.matchName
                                      : match?.matchName?.[i18n?.language] ||
                                        match?.matchName?.[currentLang] ||
                                        match?.matchName?.en ||
                                        '';
                                  const matchName = rawMatchName || tournamentName;

                                  return (
                                    <PopperSearchContentMarkets
                                      key={match.id || match.matchId}
                                      t={t}
                                      matchDate={match?.matchDate}
                                      teams={match?.teams}
                                      marketsLength={match?.totalMarket || 0}
                                      showMarketCount
                                      matchId={match?.matchId}
                                      isLive={`${match?.status}` === '1' && match?.isLive}
                                      providerMatchId={match?.providerMatchId}
                                      sportId={sportId}
                                      tournamentId={tournament?.tournamentId}
                                      matchTime={match?.matchTime}
                                      matchStatus={matchStatus}
                                      countryName={
                                        match?.country?.countryName?.[i18n?.language] ||
                                        match?.country?.countryName?.en ||
                                        ''
                                      }
                                      matchScore={match?.score}
                                      matchName={matchName}
                                      breadcrumbsItems={buildBreadcrumbItems(tournament, match)}
                                      maxBreadcrumbItems={4}
                                    />
                                  );
                                })}
                                {Number(tournament.matchCount) > tournament?.matches.length && (
                                  <Box className="load-more-btn-box">
                                    <CustomButton
                                      buttonType="quaternary"
                                      onClick={() => {
                                        handleLoadMoreMatchesClick(tournament);
                                      }}
                                      disabled={tournament?.loadMoreBtnLoading}
                                    >
                                      {tournament?.loadMoreBtnLoading ? <ThreeDotLoader /> : t('loadMore')}
                                    </CustomButton>
                                  </Box>
                                )}
                              </PopperSearchContentWrapper>
                            ) : (
                              <Match
                                filterType={filterType}
                                handleLoadMoreClick={() => {
                                  handleLoadMoreMatchesClick(tournament);
                                }}
                                matchArray={tournament?.matches}
                                loadMoreButtonDisabled={Number(tournament.matchCount) <= tournament?.matches.length}
                                loadMoreButtonLoading={tournament?.loadMoreBtnLoading}
                              />
                            )
                          ) : (
                            <DataNotFound label={t('noMatchesFound')} />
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
