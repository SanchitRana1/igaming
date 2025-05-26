import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import VIPWrapper from './style';
import { registerAffiliateService } from '../../../network/services/affiliate.service';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const VIPSection = (props) => {
  const profile = useSelector((state) => state.profile);
  const { vipSectionRow, titleText, paraText, btnText, cardContent } = props;

  const handleBecomAffiliateClick = async () => {
    try {
      await registerAffiliateService();
      openSuccessToaster({ message: 'Affiliation Request sent successfully' });
    } catch (error) {
      openErrorToaster({ message: error.message });
    }
  };

  return (
    <VIPWrapper className="vip-wrapper">
      <Box className={`vip-section ${vipSectionRow ? 'vip-section-row' : ''}`}>
        <Box className="vip-wrap">
          <Box className="vip-box">
            <Box className="text-box">
              {titleText && (
                <Typography variant="h2" className="title-text">
                  {titleText}
                </Typography>
              )}
              {paraText && (
                <Typography component="p" className="para-text">
                  {paraText}
                </Typography>
              )}
              {btnText && profile && profile?.userData && !profile?.userData?.btag && (
                <CustomButton buttonType="primary" onClick={handleBecomAffiliateClick}>
                  {btnText}
                </CustomButton>
              )}
            </Box>

            {cardContent && cardContent.length > 0 && (
              <Box className="vip-cards-grid">
                {cardContent.map((card) => (
                  <Box className="vip-card" key={card}>
                    <Box className="card-header">
                      <Box className="icon-box">{card.headerIcon}</Box>
                      <Typography variant="h6" className="header-text">
                        {card.headerText}
                      </Typography>
                    </Box>

                    <Box className="card-body">
                      <Typography component="p" className="body-text">
                        {card.bodyText}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </VIPWrapper>
  );
};

export default VIPSection;
