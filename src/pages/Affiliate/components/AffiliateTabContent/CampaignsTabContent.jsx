import React, { useState } from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import ThreeDotLoader from '../../../../components/layout/Loader/ThreeDotLoader';
// import affiliatePageTextContent from '../../constant';
import AffiliateTabContentWrapper from './style';

const CampaignsTabContent = () => {
  const { t } = useTranslation();
  const currencyIcon = '/assets/images/stock-images/dollar-yellow.svg';

  const [expanded, setExpanded] = useState(null); // Track which panel is open
  const { campaigns, fetchCampaignsLoading, commissionRate } = useSelector((state) => state.affiliate);
  const { isLoggedIn } = useSelector((state) => state.auth);

  const handleChange = (panelId) => (event, isExpanded) => {
    setExpanded(isExpanded ? panelId : null); // Only one can be open
  };

  const handleCopyLink = (link) => {
    navigator.clipboard.writeText(link);
  };

  const generateReferralLink = (campaignCode) => {
    const currentDomain = window.location.origin;
    return `${currentDomain}?r=${campaignCode}`;
  };

  if (!isLoggedIn) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box className="affiliate-campaigns-box">
          <Typography>{t('pleaseLogInToViewCampaigns')}</Typography>
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  if (fetchCampaignsLoading) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box sx={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
          <ThreeDotLoader size={32} />
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  // Ensure campaigns is an array
  const campaignsArray = Array.isArray(campaigns) ? campaigns : [];

  if (campaignsArray.length === 0) {
    return (
      <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
        <Box className="affiliate-campaigns-box">
          <DataNotFound
            label={
              <>
                {t('noCampaignsFound')}
                <br /> {t('createFirstCampaign')}
              </>
            }
          />
        </Box>
      </AffiliateTabContentWrapper>
    );
  }

  return (
    <AffiliateTabContentWrapper className="affiliate-tab-content-wrapper">
      <Box className="affiliate-campaigns-box">
        {campaignsArray.map((campaign, index) => (
          <CustomAccordion
            key={campaign.id || index}
            panelId={`panel${index}`}
            expanded={expanded === `panel${index}`}
            onChange={handleChange(`panel${index}`)}
            titleText={
              <Box className="text-box">
                <Box className="user-text-box">
                  <Typography className="username-text">{campaign.name || t('campaignName')}</Typography>
                  <Typography className="link-text">{campaign.code || t('campaignCode')}</Typography>
                </Box>

                <Box className="commission-text-box">
                  <Typography className="sub-label-text">{t('commissionEarned')}:</Typography>
                  <Typography className="amount-text">
                    <img src={currencyIcon} alt="icon" />
                    {campaign.total_commission_earned || '0.00'}
                  </Typography>
                </Box>
              </Box>
            }
            accordionContent={
              <Box className="campaigns-content-wrap">
                <Box className="campaigns-content-box">
                  <Box className="text-box">
                    <Typography className="label-text">{t('signups')}</Typography>
                    <Typography className="text">{campaign.total_referred_users || '0'}</Typography>
                  </Box>
                </Box>

                <Box className="campaigns-content-box">
                  <Box className="text-box">
                    <Typography className="label-text">{t('commissionRate')}</Typography>
                    <Typography className="text">{commissionRate ? `${commissionRate}%` : '10%'}</Typography>
                  </Box>
                </Box>

                <Box className="campaigns-content-box">
                  <CustomTextField
                    inputType="textField"
                    inputLabel={t('referralLink')}
                    value={generateReferralLink(campaign.code)}
                    InputProps={{
                      readOnly: true,
                      endAdornment: (
                        <InputAdornment position="end">
                          <CustomButton
                            buttonType="primary"
                            onClick={() => handleCopyLink(generateReferralLink(campaign.code))}
                          >
                            {t('copy')}
                          </CustomButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>
              </Box>
            }
          />
        ))}
      </Box>
    </AffiliateTabContentWrapper>
  );
};

export default CampaignsTabContent;
