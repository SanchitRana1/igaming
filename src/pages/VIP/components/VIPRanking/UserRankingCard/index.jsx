import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import CustomSkeleton from '../../../../../components/Common_UI/CustomSkeleton';
import UserRankingCardWrapper from './style';
import useVip from '../../../hooks/useVip';

const UserRankingCard = ({ vipUserLoading }) => {
  const imgPath = '/assets/images/stock-images/';
  const { vipUser } = useSelector((state) => state.vip);
  const { formatCurrency } = useVip();
  return (
    <UserRankingCardWrapper className="user-ranking-card-wrapper">
      {vipUserLoading ? (
        <>
          <Box className="card-img-box">
            <CustomSkeleton variant="circular" />
          </Box>
          <Box className="card-text-box">
            <CustomSkeleton variant="text" height="1.25rem" />
            <CustomSkeleton variant="text" height="2.125rem" />
            <CustomSkeleton height="4.75rem" />
            <CustomSkeleton variant="text" height="1.375rem" />
            <CustomSkeleton variant="text" height="1.375rem" />
          </Box>
        </>
      ) : (
        <>
          <Box className="card-img-box">
            <img src={vipUser?.categoryImage || vipUser?.currentVipTier?.imageUrl} alt="User" />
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
                  {formatCurrency(Number(vipUser?.totalWagerAmount).toFixed(2)) || '0.00'}
                </Typography>{' '}
                /{' '}
                <Typography variant="h5" className="wagered-text">
                  <img src={`${imgPath}dollar-yellow.webp`} alt="Icon" />
                  {/* 10,000.00 */}
                  {formatCurrency(vipUser?.nextVipTier?.minWagerAmount)}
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
              Current rank -{' '}
              <Typography component="span" className="text">
                {/* <img src={`${imgPath}promotion-bg-icon.webp`} alt="User" /> */}
                {/* <img src={vipUser?.nextVipTier?.imageUrl} alt="User" /> */}
                {vipUser?.currentVipTier?.name}
              </Typography>
            </Typography>

            <Typography variant="h6" className="rank-text">
              Next rank -{' '}
              <Typography component="span" className="text">
                {/* <img src={`${imgPath}promotion-bg-icon.webp`} alt="User" /> */}
                {/* <img src={vipUser?.nextVipTier?.imageUrl} alt="User" /> */}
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
