import React from 'react';
import { Box } from '@mui/material';
import PromotionCard from '../PromotionCard/PromotionCard';
// import promotionsPageTextContent from '../../constant';
import PromotionTabContentWrapper from './style';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';

const SportsPromotionTabContent = ({ allpromotions, handlePromotionEvent, loading }) => {
  // console.log(allpromotions);

  if (loading) {
    return (
      <Box className="game-loader">
        <ThreeDotLoader />
      </Box>
    );
  }

  return (
    <PromotionTabContentWrapper className="promotion-tab-content-wrapper">
      <Box className="promotion-main-card-box">
        <PromotionCard
          cardBgImg={allpromotions[0]?.imageUrl}
          paraTextBod={allpromotions[0]?.content}
          // titleTextBody='$100,000'
          // subtitleTextBody='Time check'
          btnTextFooter={allpromotions[0]?.btnText}
          titleTextFooter={allpromotions[0]?.name}
          paraTextFooter={allpromotions[0]?.description}
          dateTimeTextFooter={allpromotions[0]?.updatedAt}
          // imgGlow='none'
          handleClick={handlePromotionEvent}
          slugUrl={allpromotions[0]?.slug}
        />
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
            allpromotions?.slice(1)?.map((promo) => (
              <PromotionCard
                cardBgImg={promo?.imageUrl}
                paraTextBod={promo?.content}
                // titleTextBody='$100,000'
                // subtitleTextBody='Time check'
                btnTextFooter={promo?.btnText}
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
