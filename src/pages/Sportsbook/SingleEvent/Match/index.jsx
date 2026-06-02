import React from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import MatchContent from './MatchContent';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';

const Match = ({
  navigate,
  hideLoader = false,
  preventAutoMarketLoad = false,
  fromTab = null,
  fallbackSingleEvent = null,
}) => {
  const { t } = useTranslation();
  const singleEvent = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const singleEventMarket = useSelector((state) => state?.sportsbook?.singleEvent?.singleEventMarket);
  const loading = useSelector((state) => state?.sportsbook?.singleEvent?.loading);
  const marketIds = useSelector((state) => state?.sportsbook?.singleEvent?.marketIds);
  const marketCategories = useSelector((state) => state?.sportsbook?.singleEvent?.marketCategories);
  const resolvedSingleEvent = singleEvent || fallbackSingleEvent;
  if (hideLoader && loading) {
    return null;
  }
  return (
    <Box className="match-market-wrap">
      {!loading ? (
        resolvedSingleEvent ? (
          <MatchContent
            singleEvent={resolvedSingleEvent}
            singleEventMarket={singleEventMarket}
            loading={loading}
            marketIds={marketIds}
            navigate={navigate}
            preventAutoMarketLoad={preventAutoMarketLoad}
            fromTab={fromTab}
          />
        ) : (
          <DataNotFound label={marketCategories.length === 0 ? t('noMarketsFound') : t('MATCH_NOT_FOUND')} />
        )
      ) : (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="150px">
          <ThreeDotLoader />
        </Box>
      )}
    </Box>
  );
};

export default Match;
