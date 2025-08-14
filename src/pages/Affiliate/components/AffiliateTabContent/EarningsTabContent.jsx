import React from 'react';
import { Box, Typography } from '@mui/material';
// import affiliatePageTextContent from '../../constant';
import AffiliateTabContentWrapper from './style';

const EarningsTabContent = () => {
  console.log();

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box>
        <Typography variant="h4">Earnings Tab Content</Typography>
      </Box>
    </AffiliateTabContentWrapper>
  );
};

export default EarningsTabContent;
