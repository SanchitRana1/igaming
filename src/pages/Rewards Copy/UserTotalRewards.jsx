import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material';
import React from 'react';

const UserTotalRewards = ({ report, userReportloading }) => (
  <Card className="total-rewards-card">
    <CardContent>
      <Box className="heading-text-box">
        <Typography variant="subtitle1">Total Rewards</Typography>
      </Box>
      <Box className="text-grid">
        <Box className="text-box">
          <Typography variant="subtitle1" className="title-text">
            Daily
          </Typography>
          {userReportloading ? (
            <Typography variant="subtitle1" className="text">
              <Skeleton variant="rectangular" animation="wave" />
            </Typography>
          ) : (
            <Typography variant="subtitle1" className="text">
              ${report?.dailyRewardPoints ? Number(report?.dailyRewardPoints)?.toFixed(2) : '0.00'}
            </Typography>
          )}
        </Box>
        <Box className="text-box">
          <Typography variant="subtitle1" className="title-text">
            Weekly
          </Typography>
          {userReportloading ? (
            <Typography variant="subtitle1" className="text">
              <Skeleton variant="rectangular" animation="wave" />
            </Typography>
          ) : (
            <Typography variant="subtitle1" className="text">
              ${report?.weeklyRewardPoints ? Number(report?.weeklyRewardPoints)?.toFixed(2) : '0.00'}
            </Typography>
          )}
        </Box>
        <Box className="text-box">
          <Typography variant="subtitle1" className="title-text">
            Monthly
          </Typography>
          {userReportloading ? (
            <Typography variant="subtitle1" className="text">
              <Skeleton variant="rectangular" animation="wave" />
            </Typography>
          ) : (
            <Typography variant="subtitle1" className="text">
              ${report?.monthlyRewardPoints ? Number(report?.monthlyRewardPoints)?.toFixed(2) : '0.00'}
            </Typography>
          )}
        </Box>
        <Box className="text-box">
          <Typography variant="subtitle1" className="title-text">
            Total
          </Typography>
          {userReportloading ? (
            <Typography variant="subtitle1" className="text">
              <Skeleton variant="rectangular" animation="wave" />
            </Typography>
          ) : (
            <Typography variant="subtitle1" className="text">
              ${report?.totalRewardPoints ? Number(report?.totalRewardPoints)?.toFixed(2) : '0.00'}
            </Typography>
          )}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

export default UserTotalRewards;
