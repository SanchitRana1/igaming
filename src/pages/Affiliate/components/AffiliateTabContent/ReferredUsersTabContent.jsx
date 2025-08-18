import React from 'react';
import { Box, Typography } from '@mui/material';
// import affiliatePageTextContent from '../../constant';
import AffiliateTabContentWrapper from './style';

const ReferredUsersTabContent = () => {
  console.log();

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box>
        <Typography variant="h4">Referred Users Tab Content</Typography>
      </Box>
    </AffiliateTabContentWrapper>
  );
};

export default ReferredUsersTabContent;
