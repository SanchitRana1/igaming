import React from 'react'
import { Box } from '@mui/material'
import PageHeadingSection from '../../components/Common_Sections/PageHeadingSection';
import PromotionsWrapper from './style'

const PromotionsSection = () => {
  console.log();

  return (
    <PromotionsWrapper className="promotions-wrapper">
      <Box className="promotions-page-wrap">
        <PageHeadingSection
          pageHeadingText="Promotions"
          pageHeadingIcon={<img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="icon" />}
        />

        <Box className="promotions-section">
          <Box className="promotions-wrap">
          PromotionsWrapper
          </Box>
        </Box>
      </Box>
    </PromotionsWrapper>
  )
}

export default PromotionsSection