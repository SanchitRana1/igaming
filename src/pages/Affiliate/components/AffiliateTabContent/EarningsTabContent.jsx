import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { getAffiliatePageTextContent } from '../../constant';
import AffiliateTabContentWrapper from './style';
import ClaimEarningsModal from '../ClaimEarningsModal/ClaimEarningsModal';

const EarningsTabContent = ({ columns, data }) => {
  const affiliateDetails = useSelector((state) => state.affiliate?.affiliateDetails);
  const earnings = useSelector((state) => state.affiliate?.earnings);
  const [openClaimModal, setOpenClaimModal] = useState(false);

  const currentContent = getAffiliatePageTextContent(affiliateDetails, earnings);

  const handleOpenClaimModal = () => {
    setOpenClaimModal(true);
  };

  const handleCloseClaimModal = () => {
    setOpenClaimModal(false);
  };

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

            {items.btnText && (
              <CustomButton buttonType="primary" disabled={items.btnDisabled} onClick={handleOpenClaimModal}>
                {items.btnText}
              </CustomButton>
            )}
          </Box>
        ))}
      </Box>

      <CustomTable stickyHeader columns={columns} data={data} loading={false} />

      <ClaimEarningsModal open={openClaimModal} onClose={handleCloseClaimModal} />
    </AffiliateTabContentWrapper>
  );
};

export default EarningsTabContent;
