import React from 'react';
import { Box } from '@mui/material';
import PromotionCard from '../PromotionCard/PromotionCard';
import promotionsPageTextContent from '../../constant';
import PromotionTabContentWrapper from './style';

const SportsPromotionTabContent = () => {
  console.log();

  return (
    <PromotionTabContentWrapper className="promotion-tab-content-wrapper">
      <Box className="promotion-main-card-box">
        <PromotionCard {...promotionsPageTextContent.mainPromotionCardContent} />
      </Box>

      <Box className="promotions-grid-wrap">
        <Box className="promotions-grid-box">
          {promotionsPageTextContent.promotionCardContent.map((promo, index) => (
            <PromotionCard key={index} {...promo} />
          ))}
        </Box>
      </Box>
    </PromotionTabContentWrapper>
  );
};

export default SportsPromotionTabContent;
