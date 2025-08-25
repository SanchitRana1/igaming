import React from 'react';
import {
  Box,
  // Typography
} from '@mui/material';
// import affiliatePageTextContent from '../../constant';
import AffiliateTabContentWrapper from './style';
import CustomTable from '../../../../components/Common_UI/CustomTable';

const EarningsTabContent = ({ columns }) => {
  console.log();
  const mockAffiliateData = [
    {
      crypto: 'BTC',
      claimed: 0.002345,
      claimable: 0.000543,
      profile_image: '/assets/images/stock-images/bitcoin.png',
      rank: 4,
      user_name: 'Satoshi',
      total_wager: 12345.67,
      total_xp: 1500,
    },
    {
      crypto: 'ETH',
      claimed: 1.234,
      claimable: 0.432,
      profile_image: '/assets/images/stock-images/ethereum.png',
      rank: 5,
      user_name: 'Vitalik',
      total_wager: 98765.43,
      total_xp: 3400,
    },
    {
      crypto: 'USDT',
      claimed: 500,
      claimable: 120,
      profile_image: '/assets/images/stock-images/tether.png',
      rank: 6,
      user_name: 'StableJoe',
      total_wager: 1200,
      total_xp: 200,
    },
  ];

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box>{/* <Typography variant="h4">Earnings Tab Content</Typography> */}</Box>
      <CustomTable stickyHeader columns={columns} data={mockAffiliateData} />
    </AffiliateTabContentWrapper>
  );
};

export default EarningsTabContent;
