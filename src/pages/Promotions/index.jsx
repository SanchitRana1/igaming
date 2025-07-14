import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import PageHeadingSection from '@component/Common_Sections/PageHeadingSection';
import CustomHeading from '../../components/Common_UI/CustomHeading/CustomHeading';
import PromotionCategoryButton from './components/PromotionCategoryButton/PromotionCategoryButton';
import promotionsPageTextContent from './constant';
import PromotionCard from './components/PromotionCard/PromotionCard';
import CustomButton from '../../components/Common_UI/CustomButton/CustomButton';
import usePromotionsList from './hooks/usePromotionsList';
import PromotionsWrapper from './style';

const PromotionsSection = () => {
  const {
    allpromotions,
    currentPage,
    handlePromotionEvent,
    handlePreviousPage,
    handleNextPage,
    totalPages,
    loading,
    handleCategory,
  } = usePromotionsList();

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
                    <PromotionCategoryButton
                      categoryImg={item.categoryImg}
                      categoryText={item.categoryText}
                      categoryId={item.categoryId}
                      handleCategory={handleCategory}
                    />
                  </Grid>
                ))}
              </Grid>

              <Box className="promotions-grid-wrap">
                <CustomHeading headingText={promotionsPageTextContent.tileText} />

                <Box className="promotions-grid-box">
                  {loading ? (
                    <Box> Loading......</Box>
                  ) : (
                    allpromotions?.map((item, index) => (
                      <PromotionCard
                        key={index}
                        promotionImgSrc={item.imageUrl}
                        dateTimeText={item.createdAt}
                        amountText={item.description}
                        slug={item?.slug}
                        handleClick={handlePromotionEvent}
                      />
                    ))
                  )}
                </Box>
              </Box>

              <Box className="btn-box" display="flex" gap={2}>
                <CustomButton buttonType="tertiary" fullWidth onClick={handlePreviousPage} disabled={currentPage === 1}>
                  Previous
                </CustomButton>
                <CustomButton
                  buttonType="tertiary"
                  fullWidth
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                </CustomButton>
              </Box>

              <Typography textAlign="center" mt={2}>
                Page {currentPage} of {totalPages}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </PromotionsWrapper>
  );
};

export default PromotionsSection;
