import { Box, Typography } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import MatchLoader from './MatchLoader';
import MatchContent from './MatchContent';

const Match = ({ navigate }) => {
  const { t } = useTranslation();
  const singleEvent = useSelector((state) => state.sportsbook.singleEvent.singleEvent);
  const singleEventMarket = useSelector((state) => state.sportsbook.singleEvent.singleEventMarket);
  const loading = useSelector((state) => state.sportsbook.singleEvent.loading);
  const marketIds = useSelector((state) => state.sportsbook.singleEvent.marketIds);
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
            {t('SBhome.MATCH_NOT_FOUND')}
          </Typography>
        )
      ) : (
        <MatchLoader />
      )}
    </Box>
  );
};

export default Match;
