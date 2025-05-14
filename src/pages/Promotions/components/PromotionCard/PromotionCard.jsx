import React from 'react';
import { Box, Typography } from '@mui/material';
import convertUtcToLocal from '../../../../helpers/convertUtcToLocalTime';
import PromotionCardWrapper from './style';

const PromotionCard = ({ promotionImgSrc, dateTimeText, amountText, handleClick, slug }) => {
  console.log();

  return (
    <PromotionCardWrapper className="promotion-card" onClick={() => handleClick(slug)}>
      <Box className="img-wrap">
        <Box className="img-box">
          <img
            src={promotionImgSrc || '../../../../public/assets/images/stock-images/default-game-img.webp'}
            alt="Thumbnail"
          />
        </Box>
      </Box>

      <Box className="text-box">
        <Typography variant="h6" className="date-time-text">
          {convertUtcToLocal(dateTimeText)}
        </Typography>
        <Typography variant="h5" className="amount-text">
          {amountText}
        </Typography>
      </Box>
    </PromotionCardWrapper>
  );
};

export default PromotionCard;
