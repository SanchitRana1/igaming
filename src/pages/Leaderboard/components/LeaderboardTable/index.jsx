import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import LeaderboardTableWrapper from './style';

const LeaderboardTable = ({ columns, data, loading, leaderboardData, formatCurrencyWithComma }) => {
  const currencyIcon = '/assets/images/stock-images/dollar-yellow.svg';
  // '/assets/images/stock-images/b-coin.webp',
  const { t } = useTranslation();

  if (!data?.length) {
    return (
      <LeaderboardTableWrapper className="leaderboard-table-wrapper">
        <DataNotFound label={t('noDataAvailable')} />
      </LeaderboardTableWrapper>
    );
  }

  return (
    <LeaderboardTableWrapper className="leaderboard-table-wrapper">
      <Box className="currency-rank-box">
        <Typography className="label-text">
          {t('currentRank')}: # {leaderboardData?.myRankResult ? leaderboardData?.myRankResult?.rank : ''}
        </Typography>

        <Box className="rant-text-box">
          <Box className="rant-text-box-inner">
            <Typography className="sub-label-text">{t('totalWagered')}:</Typography>
            <Typography className="amount-text">
              <img src={currencyIcon} alt="icon" />
              {leaderboardData?.myRankResult
                ? formatCurrencyWithComma(Number(leaderboardData?.myRankResult?.total_wager).toFixed(2))
                : '0.00'}
            </Typography>
          </Box>

          <Box className="rant-text-box-inner">
            <Typography className="sub-label-text">XP:</Typography>
            <Typography className="amount-text">
              {/* <img src={currencyIcon} alt="icon" /> */}
              {leaderboardData?.myRankResult ? leaderboardData?.myRankResult?.total_xp : '0.00'}
            </Typography>
          </Box>
        </Box>
      </Box>

      <CustomTable stickyHeader columns={columns} data={data} loading={loading} />
    </LeaderboardTableWrapper>
  );
};

export default LeaderboardTable;
