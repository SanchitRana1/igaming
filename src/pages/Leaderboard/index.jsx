import React, { useEffect } from 'react';
import { Box } from '@mui/material';
// import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
// import RankingIcon from '../../assets/icons/Ranking';
import { useDispatch, useSelector } from 'react-redux';
import LeaderboardTable from './components/LeaderboardTable';
import LeaderboardWrapper from './style';
import useLeaderboard from './hooks/useLeaderboard';
import LeaderbordBanner from './components/LeaderboardBanner';
import { fetchLeaderboardDataStart } from '../../redux-saga/leaderboard/leaderboard.redux';
import LeaderboardBannerData from './components/LeaderboardBanner/LeaderboardBannerData';

const Leaderboard = () => {
  const { userData } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const { leaderboardDataLoading, leaderboardData } = useSelector((state) => state.leaderboard);
  const { columns, data } = useLeaderboard({ leaderboardData: leaderboardData?.leaderBoard });
  useEffect(() => {
    dispatch(fetchLeaderboardDataStart({ userId: userData?.id }));
  }, [userData]);
  return (
    <LeaderboardWrapper className="leaderboard-wrapper">
      <Box className="leaderboard-page-wrap">
        <Box className="leaderboard-section">
          <Box className="leaderboard-wrap">
            {/* <CustomSectionHeading headingIcon={<RankingIcon />} headingText="Leaderboard" /> */}
            <LeaderbordBanner customContent={<LeaderboardBannerData titleText="Leaderboard" />} />

            <Box className="leaderboard-box">
              <LeaderboardTable
                columns={columns}
                data={data}
                loading={leaderboardDataLoading}
                leaderboardData={leaderboardData}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </LeaderboardWrapper>
  );
};

export default Leaderboard;
