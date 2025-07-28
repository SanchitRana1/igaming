import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import CustomLinearProgress from '../CustomLinearProgress';
import RankingProgressCardWrapper from './style';

const RankingProgressCard = () => {
  const formatCurrency = (value) => {
    if (!value) return '';
    // Remove all characters except numbers and decimal
    const cleaned = value.toString().replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = cleaned.split('.');

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decimalPart ? `$ ${formattedInteger}.${decimalPart} USD` : `$ ${formattedInteger} USD`;
  };
  const { vipUser } = useSelector((state) => state.vip);

  return (
    <RankingProgressCardWrapper className="ranking-progress-card-wrapper">
      <Box className="header-box">
        <Typography variant="h6" className="header-text">
          Ranking Progress
        </Typography>
      </Box>
      <Box className="body-box">
        <Box className="progress-text-box">
          <Typography component="span" className="wagered-text">
            {formatCurrency(Number(vipUser?.totalWagerAmount).toFixed(2)) || '0.00'} /{' '}
            <Typography component="span">{formatCurrency(vipUser?.nextVipTier?.minWagerAmount)} </Typography>{' '}
            <Typography component="div" className="chip-text">
              Wagered
            </Typography>
          </Typography>
          <Typography component="span" className="progress-text">
            {Number(vipUser?.progress).toFixed(2)}%
          </Typography>
        </Box>

        <CustomLinearProgress value={Number(vipUser?.progress).toFixed(2)} />

        <Box className="ranking-text-box">
          <Typography component="span" className="text">
            {vipUser?.currentVipTier?.name}
          </Typography>
          <Typography component="span" className="ranking-text">
            {/* <img src="../../../../public/assets/images/stock-images/rank-bronze.webp" alt="Icon" /> */}
            {vipUser?.nextVipTier?.name}
          </Typography>
        </Box>
      </Box>
    </RankingProgressCardWrapper>
  );
};

export default RankingProgressCard;
