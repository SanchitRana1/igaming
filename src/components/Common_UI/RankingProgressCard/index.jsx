import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomLinearProgress from '../CustomLinearProgress';
import RankingProgressCardWrapper from './style';
import useVip from '../../../pages/VIP/hooks/useVip';
import CustomSkeleton from '../CustomSkeleton';

const RankingProgressCard = () => {
  const { t } = useTranslation();
  const { vipUser, vipUserLoading } = useSelector((state) => state.vip);
  const { formatCurrency } = useVip();
  const formattedProgress =
    vipUser?.currentVipTier?.name === 'Betski Royal'
      ? '100.00'
      : vipUser?.progress && Number(vipUser?.progress) > 100
        ? '100.00'
        : Number(vipUser?.progress).toFixed(2);
  return (
    <RankingProgressCardWrapper className="ranking-progress-card-wrapper">
      {vipUserLoading ? (
        <>
          <Box className="welcome-text-box">
            <CustomSkeleton variant="text" height="3rem" width="10rem" />
          </Box>
          <Box className="ranking-progress-card">
            <Box className="header-box">
              <CustomSkeleton variant="text" height="1.33rem" width="10rem" />
            </Box>
            <CustomSkeleton variant="text" height="3rem" />
            <CustomSkeleton height="3rem" />
          </Box>
        </>
      ) : (
        <>
          <Box className="welcome-text-box">
            <Typography variant="h5" className="welcome-text">
              {t('welcome')}{' '}
              <Typography component="span" className="user-name-text">
                {vipUser && vipUser?.userName}
              </Typography>
            </Typography>
          </Box>

          <Box className="ranking-progress-card">
            <Box className="header-box">
              <Typography variant="h6" className="header-text">
                {t('rankingProgress')}
              </Typography>
            </Box>
            <Box className="body-box">
              <Box className="progress-text-box">
                <Typography component="span" className="wagered-text">
                  {formatCurrency(Number(vipUser?.totalWagerAmount).toFixed(2)) || '0.00'}
                  {vipUser?.currentVipTier?.name === 'Betski Royal' ? null : (
                    <>
                      /{' '}
                      <Typography component="span">{formatCurrency(vipUser?.nextVipTier?.minWagerAmount)} </Typography>{' '}
                      <Typography component="div" className="chip-text">
                        {t('wagered')}
                      </Typography>
                    </>
                  )}
                </Typography>
                <Typography component="span" className="progress-text">
                  {vipUser?.currentVipTier?.name === 'Betski Royal'
                    ? '100.00 %'
                    : `${Number(vipUser?.progress).toFixed(2) || '0.00'}%`}
                </Typography>
              </Box>

              <CustomLinearProgress value={Number(formattedProgress).toFixed(2)} />

              <Box className="ranking-text-box">
                <Typography component="span" className="text">
                  <img src={vipUser?.currentVipTier?.Vip?.imageUrl} alt="Icon" />
                  {vipUser?.currentVipTier?.name}
                </Typography>

                {vipUser?.nextVipTier && (
                  <Typography component="span" className="ranking-text">
                    <img src={vipUser?.nextVipTier?.Vip?.imageUrl} alt="Icon" />
                    {vipUser?.nextVipTier?.name}
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </>
      )}
    </RankingProgressCardWrapper>
  );
};

export default RankingProgressCard;
