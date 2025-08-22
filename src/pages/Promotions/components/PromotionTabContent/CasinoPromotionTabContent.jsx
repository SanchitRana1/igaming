import React from 'react';
import { Box } from '@mui/material';
import PromotionCard from '../PromotionCard/PromotionCard';
// import promotionsPageTextContent from '../../constant';
import PromotionTabContentWrapper from './style';
// import usePromotionsList from '../../hooks/usePromotionsList';

const CasinoPromotionTabContent = ({ allpromotions, handlePromotionEvent, loading }) => {
  // const {
  //   allpromotions,
  //   // currentPage,
  //   // handlePromotionEvent,
  //   // handlePreviousPage,
  //   // handleNextPage,
  //   // totalPages,
  //   // loading,
  //   // handleCategory,
  // } = usePromotionsList();
  // console.log("allpromotions", allpromotions);
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <PromotionTabContentWrapper className="promotion-tab-content-wrapper">
      <Box className="promotion-main-card-box">
        {/* <PromotionCard {...promotionsPageTextContent.mainPromotionCardContent} /> */}
        {allpromotions
          .filter((promo) => promo?.slug === 'weekly-race')
          .map((promo) => (
            <PromotionCard
              cardBgImg={promo?.imageUrl}
              paraTextBod={promo?.content}
              btnTextFooter="Race"
              // titleTextFooter='Time check'
              dateTimeTextFooter={promo?.updatedAt}
              imgGlow="none"
              handleClick={handlePromotionEvent}
              slugUrl={promo?.slug}
              titleTextFooter={promo?.name}
              paraTextFooter={promo?.description}
            />
          ))}

        {/* {allpromotions && allpromotions?.map(promo => (
          <PromotionCard
            cardBgImg={promo?.imageUrl}
            paraTextBod={promo?.content}
            titleTextBody='$100,000'
            subtitleTextBody='Time check'
            btnTextFooter='Race'
            titleTextFooter='Time check'
            paraTextFooter=
            'Climb the leaderboard for your shot at a $30,000 top prize! With $100,000 in total rewards and prizes for the top 100 players, every...'
            dateTimeTextFooter={promo?.updatedAt}
            imgGlow='none'
          />
        ))} */}

        {/* cardBgImg: `${imgPath}promotion-card-bg-img-01.webp`,
    promotionImgSrc: `${imgPath}promotion-card-content-img-01.webp`,
    titleTextBody: '$100,000',
    subtitleTextBody: 'Monthly Race',
    paraTextBody: (
      <>
        Race to the top, <br />
        Claim Your Share!
      </>
    ),
    btnTextFooter: 'Race',
    titleTextFooter: '$100,000 Monthly Wager Race!',
    paraTextFooter:
      'Climb the leaderboard for your shot at a $30,000 top prize! With $100,000 in total rewards and prizes for the top 100 players, every...',
    dateTimeTextFooter: '31.12.2028',
    imgGlow: 'none',
    imgScale: '', */}
      </Box>

      <Box className="promotions-grid-wrap">
        <Box className="promotions-grid-box">
          {/* {promotionsPageTextContent.promotionCardContent.map((promo, index) => (
            <PromotionCard key={index} {...promo} />
          ))} */}

          {allpromotions &&
            allpromotions
              .filter((promo) => promo?.slug !== 'weekly-race')
              ?.map((promo) => (
                <PromotionCard
                  cardBgImg={promo?.imageUrl}
                  paraTextBod={promo?.content}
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

export default CasinoPromotionTabContent;
