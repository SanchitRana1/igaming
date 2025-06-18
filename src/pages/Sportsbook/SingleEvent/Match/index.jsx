import React from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import MatchContent from './MatchContent';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';

const Match = ({ navigate }) => {
  const { t } = useTranslation();
  const singleEvent = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const singleEventMarket = useSelector((state) => state?.sportsbook?.singleEvent?.singleEventMarket);
  const loading = useSelector((state) => state?.sportsbook?.singleEvent?.loading);
  const marketIds = useSelector((state) => state?.sportsbook?.singleEvent?.marketIds);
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
          <DataNotFound label={t('MATCH_NOT_FOUND')} />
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
