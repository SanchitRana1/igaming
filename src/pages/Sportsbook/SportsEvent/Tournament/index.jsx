import React, { useEffect, useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import MatchContent from '../../Home/Matches/MatchContent';
import { getTournamentStart } from '../../../../redux-saga/sportsbook/tournament/tournament.redux';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Tournament = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { tournamentId } = useParams();

  const { tournaments: matches, loading, totalPages } = useSelector((state) => state.sportsbook.tournament);
  const [page, setPage] = useState(1);
  const LIMIT = 10;

  useEffect(() => {
    const params = {
      tournamentId,
      page,
      limit: LIMIT,
    };
    dispatch(getTournamentStart({ ...params }));
  }, [dispatch, page, tournamentId]);

  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  const hasMore = page < totalPages;
  if (loading && matches.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress size={32} />
      </Box>
    );
  }

  if (matches.length > 0) {
    const tournament = matches[0]?.tournaments;

    return (
      <CustomAccordion
        key={tournament?.tournamentId}
        panelId={`panel_country_${tournament?.tournamentId}`}
        titleText={tournament?.tournamentName?.[i18n.language]}
        // count={tournament?.matchCount}
        accordionContent={
          <>
            {matches.map((event) => (
              <MatchContent key={event.id || event.matchId} match={event} filterType="" />
            ))}
            {hasMore && (
              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <CustomButton buttonType="tertiary" onClick={handleLoadMore} disabled={loading || !hasMore}>
                  {loading ? 'Loading...' : 'Load More'}
                </CustomButton>
              </Box>
            )}
          </>
        }
      />
    );
  }

  return <DataNotFound label={t('noMatchesFound')} />;
};

export default Tournament;
