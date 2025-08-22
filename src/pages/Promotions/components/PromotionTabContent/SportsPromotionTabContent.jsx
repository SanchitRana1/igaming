import React from 'react';
import { Box } from '@mui/material';
import PromotionCard from '../PromotionCard/PromotionCard';
import promotionsPageTextContent from '../../constant';
import PromotionTabContentWrapper from './style';

const SportsPromotionTabContent = ({ allpromotions, handlePromotionEvent, loading }) => {
  console.log();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <PromotionTabContentWrapper className="promotion-tab-content-wrapper">
      <Box className="promotion-main-card-box">
        <PromotionCard {...promotionsPageTextContent.mainPromotionCardContent} />
      </Box>

      {/* <Box className="promotions-grid-wrap">
        <Box className="promotions-grid-box">
          {promotionsPageTextContent.promotionCardContent.map((promo, index) => (
            <PromotionCard key={index} {...promo} />
          ))}
        </Box>
      </Box> */}
      <Box className="promotions-grid-wrap">
        <Box className="promotions-grid-box">
          {/* {promotionsPageTextContent.promotionCardContent.map((promo, index) => (
                  <PromotionCard key={index} {...promo} />
                ))} */}
          {allpromotions &&
            allpromotions?.map((promo) => (
              <PromotionCard
                cardBgImg={promo?.imageUrl}
                paraTextBod={promo?.content}
                // titleTextBody='$100,000'
                // subtitleTextBody='Time check'
                btnTextFooter="Race"
                titleTextFooter={promo?.name}
                paraTextFooter={promo?.description}
                dateTimeTextFooter={promo?.updatedAt}
                // imgGlow='none'
                handleClick={handlePromotionEvent}
                slugUrl={promo?.slug}
              />
            ))}
        </Box>
      </Box>
    </PromotionTabContentWrapper>
  );
};

export default SportsPromotionTabContent;
