import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import MatchContent from './MatchContent';

const Match = ({ navigate }) => {
  const { t } = useTranslation();
  const singleEvent = useSelector((state) => state.sportsbook.singleEvent.singleEvent);
  const singleEventMarket = useSelector((state) => state.sportsbook.singleEvent.singleEventMarket);
  const loading = useSelector((state) => state.sportsbook.singleEvent.loading);
  const marketIds = useSelector((state) => state.sportsbook.singleEvent.marketIds);
  console.log('singleEventMarket', singleEventMarket);
  console.log('singleEvent', singleEvent);
  return (
    <Box className="match-market-wrap">
      {!loading ? (
        singleEvent ? (
          <MatchContent
            singleEvent={singleEvent}
            singleEventMarket={singleEventMarket}
            loading={loading}
            marketIds={marketIds}
            navigate={navigate}
          />
        ) : (
          <Typography textAlign="center" variant="h6">
            {t('MATCH_NOT_FOUND')}
          </Typography>
        )
      ) : (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="150px">
          <CircularProgress />
        </Box>
      )}
    </Box>
  );
};

export default Match;
