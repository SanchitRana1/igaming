// import React, { useMemo } from 'react';
// import { Box, Typography } from '@mui/material';
// import affiliatePageTextContent from '../../constant';
// import { useTranslation } from 'react-i18next';
import AffiliateTabContentWrapper from './style';
import CustomTable from '../../../../components/Common_UI/CustomTable';

const ReferredUsersTabContent = ({ columns }) => {
  console.log();
  const data = [
    {
      username: 'john_doe',
      registered: '2025-07-01',
      campaign: 'Summer Blast',
      wagered: '1200.50',
      commission: '150.25',
    },
    {
      username: 'jane_smith',
      registered: '2025-06-28',
      campaign: 'Crypto Promo',
      wagered: '850.00',
      commission: '95.75',
    },
    {
      username: 'crypto_king',
      registered: '2025-06-15',
      campaign: 'VIP Referral',
      wagered: '5600.00',
      commission: '700.00',
    },
  ];

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      {/* <Box>
        <Typography variant="h4">Referred Users Tab Content</Typography>
      </Box> */}
      <CustomTable
        stickyHeader
        columns={columns}
        data={data || []}
        // loading={loading}
      />
    </AffiliateTabContentWrapper>
  );
};

export default ReferredUsersTabContent;
