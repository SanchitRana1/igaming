import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@mui/material';
import CustomSkeleton from '../../../../../components/Common_UI/CustomSkeleton';
import UserRankingCardWrapper from './style';
import useVip from '../../../hooks/useVip';

const UserRankingCard = ({ vipUserLoading }) => {
  const { t } = useTranslation();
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
            <img src={vipUser?.currentVipTier?.Vip?.imageUrl} alt="User" />
          </Box>
          <Box className="card-text-box">
            <Typography variant="h5" className="welcome-text">
              {t('welcomeBack')}{' '}
              <Typography component="span" className="user-name-text">
                {vipUser && vipUser?.userName}
              </Typography>
            </Typography>

            <Box className="wagered-wrap">
              <Typography variant="body1" className="wagered-label-text">
                {t('wagered')}
              </Typography>
              <Box className="wagered-box">
                <Typography variant="h5" className="wagered-text">
                  <img src={`${imgPath}dollar-yellow.svg`} alt="Icon" />
                  {/* 0.00 */}
                  {formatCurrency(Number(vipUser?.totalWagerAmount).toFixed(2)) || '0.00'}
                </Typography>{' '}
                {vipUser?.currentVipTier?.name === 'Betski Royal' ? null : (
                  <>
                    /{' '}
                    <Typography variant="h5" className="wagered-text">
                      <img src={`${imgPath}dollar-yellow.svg`} alt="Icon" />
                      {/* 10,000.00 */}
                      {formatCurrency(vipUser?.nextVipTier?.minWagerAmount)}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>

            <Typography variant="h6" className="progress-text">
              {t('yourProgress')} -{' '}
              <Typography component="span" className="text">
                {vipUser?.currentVipTier?.name === 'Betski Royal'
                  ? '100.00 %'
                  : `${Number(vipUser?.progress).toFixed(2) || '0.00'}%`}
                {/* {Number(vipUser?.progress).toFixed(2) || '0.00'}% */}
              </Typography>
            </Typography>

            <Typography variant="h6" className="rank-text">
              {t('currentRank')} -{' '}
              <Typography component="span" className="text">
                {/* <img src={`${imgPath}promotion-bg-icon.webp`} alt="User" /> */}
                {vipUser?.currentVipTier?.name}
              </Typography>
            </Typography>
            {vipUser?.currentVipTier?.name === 'Betski Royal' ? null : (
              <Typography variant="h6" className="rank-text">
                {t('nextRank')} -{' '}
                <Typography component="span" className="text">
                  {/* <img src={`${imgPath}promotion-bg-icon.webp`} alt="User" /> */}
                  {vipUser?.nextVipTier?.name}
                </Typography>
              </Typography>
            )}
          </Box>
        </>
      )}
    </UserRankingCardWrapper>
  );
};

export default UserRankingCard;
