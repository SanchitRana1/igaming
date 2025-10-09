import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import RankingIcon from '../../assets/icons/Ranking';
import LeaderboardTable from './components/LeaderboardTable';
import useLeaderboard from './hooks/useLeaderboard';
import { fetchLeaderboardDataStart } from '../../redux-saga/leaderboard/leaderboard.redux';
import LeaderboardWrapper from './style';
import LeaderboardBanner from './components/LeaderboardBanner';

const Leaderboard = () => {
  const { userData } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { leaderboardDataLoading, leaderboardData } = useSelector((state) => state.leaderboard);
  const { columns, data, formatCurrencyWithComma } = useLeaderboard({ leaderboardData: leaderboardData?.leaderBoard });
  useEffect(() => {
    dispatch(fetchLeaderboardDataStart({ userId: userData?.id, limit: 10 }));
  }, [userData]);

  return (
    <LeaderboardWrapper className="leaderboard-wrapper">
      <Box className="leaderboard-page-wrap">
        <Box className="leaderboard-section">
          <Box className="leaderboard-wrap">
            <CustomSectionHeading headingIcon={<RankingIcon />} headingText={t('leaderboard')} />

            <LeaderboardBanner />

            <Box className="leaderboard-box">
              <LeaderboardTable
                columns={columns}
                data={data}
                loading={leaderboardDataLoading}
                leaderboardData={leaderboardData}
                formatCurrencyWithComma={formatCurrencyWithComma}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </LeaderboardWrapper>
  );
};

export default Leaderboard;
