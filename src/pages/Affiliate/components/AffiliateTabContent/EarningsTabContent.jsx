import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { getAffiliatePageTextContent } from '../../constant';
import AffiliateTabContentWrapper from './style';

const EarningsTabContent = ({ columns }) => {
  const affiliateDetails = useSelector((state) => state.affiliate?.affiliateDetails);
  const earnings = useSelector((state) => state.affiliate?.earnings);

  const currentContent = getAffiliatePageTextContent(affiliateDetails, earnings);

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
      <Box className="affiliate-earnings-claimed-grid-box">
        {currentContent.affiliateEarningsClaimedContent.map((items, index) => (
          <Box key={index} className="affiliate-earnings-claimed-card">
            <Box className="text-box">
              {items.icon && (
                <Box className="icon-box">
                  <img src={items.icon} alt="Icon" />
                </Box>
              )}
              <Box className="inner-text-box">
                {items.labelText && (
                  <Typography variant="body1" className="label-text">
                    {items.labelText}
                  </Typography>
                )}
                {items.text && (
                  <Typography variant="h5" className="text">
                    {items.text}
                  </Typography>
                )}
              </Box>
            </Box>

            {items.btnText && <CustomButton buttonType="primary">{items.btnText}</CustomButton>}
          </Box>
        ))}
      </Box>

      <CustomTable stickyHeader columns={columns} data={mockAffiliateData} loading={false} />
    </AffiliateTabContentWrapper>
  );
};

export default EarningsTabContent;
