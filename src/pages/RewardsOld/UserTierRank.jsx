/* eslint-disable computed-property-spacing */
import React from 'react';
import { Box, Card, CardContent, LinearProgress, Skeleton, Typography } from '@mui/material';
import i18next from 'i18next';
import { getNextTier } from './helper';

const UserTierRank = ({ userTierInfo, tiers, userReportloading }) => {
  const nextTierInfo = getNextTier(userTierInfo, tiers);
  return (
    <Card className="rank-card">
      <CardContent>
        <Box className="heading-text-box">
          <Typography variant="subtitle1">Your Rank</Typography>
          {userReportloading ? (
            <Typography variant="subtitle2">
              <Skeleton variant="rectangular" animation="wave" />
            </Typography>
          ) : (
            <Typography variant="subtitle2">{userTierInfo?.tierCategory?.tierName[i18next?.language]}</Typography>
          )}
        </Box>
        <Box className="rank-box">
          <Box className="rank-img-box">
            <img src={userTierInfo?.tierCategory?.tierImage} alt="Icon" />
          </Box>
        </Box>
        <Box className="rank-progress-box">
          <Box className="text-box">
            {userReportloading ? (
              <Typography variant="subtitle1">
                <Skeleton variant="rectangular" animation="wave" />
              </Typography>
            ) : (
              <Typography variant="subtitle1">{userTierInfo?.tierCategory?.tierName[i18next?.language]}</Typography>
            )}
            {userReportloading ? (
              <Typography variant="subtitle1">
                <Skeleton variant="rectangular" animation="wave" />
              </Typography>
            ) : (
              <Typography variant="subtitle1">{nextTierInfo?.tier?.tierName[i18next?.language]}</Typography>
            )}
          </Box>
          <LinearProgress variant="determinate" value={Number(nextTierInfo?.percentageCompletion) || 0} />
          {userReportloading ? (
            <Typography variant="subtitle2">
              <Skeleton variant="rectangular" animation="wave" />
            </Typography>
          ) : (
            <Typography variant="subtitle2">{nextTierInfo?.wagerDiff} wager needed</Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default UserTierRank;
