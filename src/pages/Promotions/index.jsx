import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import PageHeadingSection from '@component/Common_Sections/PageHeadingSection';
import PromotionsWrapper from './style';
import PromotionCategoryButton from './components/PromotionCategoryButton/PromotionCategoryButton';
import promotionsPageTextContent from './constant';
import PromotionCard from './components/PromotionCard/PromotionCard';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';
import usePromotionsContent from './hooks/usePromotionsContent';

const PromotionsSection = () => {
  const {
    // promotionsContent,
    allpromotions,
    // loading,
    // contentLoading
  } = usePromotionsContent();
  return (
    <PromotionsWrapper className="promotions-wrapper">
      <Box className="promotions-page-wrap">
        <PageHeadingSection
          pageHeadingText="Promotions"
          pageHeadingIcon={<img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="icon" />}
        />

        <Box className="promotions-section">
          <Box className="promotions-wrap">
            <Box className="promotions-box">
              <Grid container spacing={{ xxl: 2, xl: 1.5, lg: 0.75, md: 0.5, sm: 0.5, xs: 0.375, us: 0.375 }}>
                {promotionsPageTextContent.promotionCategoryButtonContent.map((item, index) => (
                  <Grid item xs={6} us={6} key={index}>
                    <PromotionCategoryButton categoryImg={item.categoryImg} categoryText={item.categoryText} />
                  </Grid>
                ))}
              </Grid>

              <Box className="promotions-grid-wrap">
                <Typography variant="h3" className="promotion-title-text">
                  {promotionsPageTextContent.tileText}
                </Typography>

                <Box className="promotions-grid-box">
                  {allpromotions?.map((item, index) => (
                    <PromotionCard
                      key={index}
                      promotionImgSrc={item.imageUrl}
                      dateTimeText={item.createdAt}
                      amountText={item.description}
                    />
                  ))}
                </Box>
              </Box>

              <Box className="btn-box">
                <CustomButton buttonType="tertiary" fullWidth>
                  Previous
                </CustomButton>
                <CustomButton buttonType="tertiary" fullWidth>
                  Next
                </CustomButton>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </PromotionsWrapper>
  );
};

export default PromotionsSection;
