import React from 'react';
import { useSelector } from 'react-redux';
import { Box, CircularProgress, Typography } from '@mui/material';
import UserRankingCardWrapper from './style';

const UserRankingCard = ({ vipUserLoading }) => {
  const imgPath = '/assets/images/stock-images/';
  const { vipUser } = useSelector((state) => state.vip);
  return (
    <UserRankingCardWrapper className="user-ranking-card-wrapper">
      {vipUserLoading ? (
        <CircularProgress />
      ) : (
        <>
          <Box className="card-img-box">
            {/* <img src={`${imgPath}promotion-bg-icon.webp`} alt="User" /> */}
            <img src={vipUser?.currentVipTier?.imageUrl} alt="User" />
          </Box>
          <Box className="card-text-box">
            <Typography variant="h5" className="welcome-text">
              Welcome back,{' '}
              <Typography component="span" className="user-name-text">
                {vipUser && vipUser?.userName}
              </Typography>
            </Typography>

            <Box className="wagered-wrap">
              <Typography variant="body1" className="wagered-label-text">
                Wagered
              </Typography>
              <Box className="wagered-box">
                <Typography variant="h5" className="wagered-text">
                  <img src={`${imgPath}dollar-yellow.webp`} alt="Icon" />
                  {/* 0.00 */}
                  {Number(vipUser?.totalWagerAmount).toFixed(2) || '0.00'}
                </Typography>{' '}
                /{' '}
                <Typography variant="h5" className="wagered-text">
                  <img src={`${imgPath}dollar-yellow.webp`} alt="Icon" />
                  {/* 10,000.00 */}
                  {vipUser?.nextVipTier?.minWagerAmount}
                </Typography>
              </Box>
            </Box>

            <Typography variant="h6" className="progress-text">
              Your progress -{' '}
              <Typography component="span" className="text">
                {Number(vipUser?.progress).toFixed(2) || '0.00'}%
              </Typography>
            </Typography>

            <Typography variant="h6" className="rank-text">
              Next rank -{' '}
              <Typography component="span" className="text">
                {/* <img src={`${imgPath}promotion-bg-icon.webp`} alt="User" /> */}
                <img src={vipUser?.nextVipTier?.imageUrl} alt="User" />
                {vipUser?.nextVipTier?.name}
              </Typography>
            </Typography>
          </Box>
        </>
      )}
    </UserRankingCardWrapper>
  );
};

export default UserRankingCard;
