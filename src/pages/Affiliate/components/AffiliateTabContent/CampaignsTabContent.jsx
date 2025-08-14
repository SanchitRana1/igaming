import React from 'react';
import { Box, Typography } from '@mui/material';
// import affiliatePageTextContent from '../../constant';
import AffiliateTabContentWrapper from './style';

const CampaignsTabContent = () => {
  console.log();

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box>
        <Typography variant="h4">Campaigns Tab Content</Typography>
      </Box>
    </AffiliateTabContentWrapper>
  );
};

export default CampaignsTabContent;
