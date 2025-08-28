import React, { useState } from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
// import affiliatePageTextContent from '../../constant';
import AffiliateTabContentWrapper from './style';

const CampaignsTabContent = () => {
  const currencyIcon = '/assets/images/stock-images/dollar-yellow.webp';

  const [expanded, setExpanded] = useState(null); // Track which panel is open
  const handleChange = (panelId) => (event, isExpanded) => {
    setExpanded(isExpanded ? panelId : null); // Only one can be open
  };

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box className="affiliate-campaigns-box">
        <CustomAccordion
          panelId="panel1"
          expanded={expanded === 'panel1'}
          onChange={handleChange('panel1')}
          titleText={
            <Box className="text-box">
              <Box className="user-text-box">
                <Typography className="username-text">Carlosn24</Typography>
                <Typography className="link-text">https://dev.betski.com/</Typography>
              </Box>

              <Box className="commission-text-box">
                <Typography className="sub-label-text">Commission Earned:</Typography>
                <Typography className="amount-text">
                  <img src={currencyIcon} alt="icon" />
                  0.00
                </Typography>
              </Box>
            </Box>
          }
          accordionContent={
            <Box className="campaigns-content-wrap">
              <Box className="campaigns-content-box">
                <Box className="text-box">
                  <Typography className="label-text">Signups</Typography>
                  <Typography className="text">0</Typography>
                </Box>
              </Box>

              <Box className="campaigns-content-box">
                <Box className="text-box">
                  <Typography className="label-text">Commission Rate</Typography>
                  <Typography className="text">10%</Typography>
                </Box>
              </Box>

              <Box className="campaigns-content-box">
                <CustomTextField
                  inputType="textField"
                  inputLabel="Referral Link"
                  value="https://platform.com/ery/dfiu/sdufhiush454545hd=85464dfdfhfjk"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <CustomButton buttonType="primary">Copy</CustomButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Box>
          }
        />
      </Box>
    </AffiliateTabContentWrapper>
  );
};

export default CampaignsTabContent;
