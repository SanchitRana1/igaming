import React from 'react';
import { Box, Divider, Typography } from '@mui/material';
import CustomTable from '../../components/Common_UI/CustomTable';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';
import streamerLeaderboardData from './constant';
import StreamerLeaderboardWrapper from './style';

const StreamerLeaderboard = () => {
  const { topStreamerLeaderboard } = streamerLeaderboardData;

  const handleRowClick = (row, index) => {
    console.log('Row clicked:', row, index);
  };

  const handleProfileClick = (index) => {
    console.log('Profile clicked at index:', index);
  };

  return (
    <StreamerLeaderboardWrapper className="streamer-leaderboard-wrapper">
      <Box className="streamer-leaderboard-page-wrap">
        <Box className="streamer-leaderboard-section">
          <Box className="streamer-leaderboard-wrap">
            <Box className="streamer-leaderboard-box">
              <Box className="text-box">
                <Typography variant="h2" className="title-text">
                  $4K KERMIT LEADERBOARD IS LIVE!
                </Typography>
                <Typography variant="body1" className="para-text">
                  Bet with Code KERMIT to climb the ranks.
                  <br />
                  Updates every 15 mins • Fair play required.
                  <br />
                  10% Lossback available — open a Discord ticket to claim.
                </Typography>
              </Box>

              <Box className="btn-box">
                <CustomButton buttonType="primary">Sign Up</CustomButton>
                <CustomButton buttonType="primary">Previous Leaderboard</CustomButton>
              </Box>

              <Box className="streamer-leaderboard-container">
                {topStreamerLeaderboard.map((item) => (
                  <Box key={item.rank} className={`streamer-leaderboard-card ${item.isWinner ? 'winner-card' : ''}`}>
                    <Box className="img-box">
                      <img src={item.badgeImg} alt={`Rank ${item.rank}`} />
                    </Box>
                    <Divider />

                    <Box className="card-text-box">
                      <Typography variant="h6" className="name-text">
                        {item.nameText}
                      </Typography>

                      <Box className="wagered-box">
                        <Typography component="span">WAGERED</Typography>
                        <Typography component="span" className="wagered-text">
                          {item.wageredAmount}
                        </Typography>
                      </Box>

                      <Typography variant="h6" className="reward-amount-text">
                        {item.rewardAmount}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box className="streamer-leaderboard-table-box">
              <CustomTable
                columns={streamerLeaderboardData.columns}
                data={streamerLeaderboardData.data}
                stickyHeader
                loading={false}
                isClickable
                onRowClick={handleRowClick}
                onProfileClick={handleProfileClick}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </StreamerLeaderboardWrapper>
  );
};

export default StreamerLeaderboard;
