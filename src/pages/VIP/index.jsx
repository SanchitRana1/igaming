import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import WelcomeBanner from './components/WelcomeBanner';
import VIPRanking from './components/VIPRanking';
import RealLifePrizes from './components/RealLifePrizes';
import VIPPerks from './components/VIPPerks';
import FAQSection from '../../components/Common_Sections/FAQSection';
import RankingIcon from '../../assets/icons/Ranking';
import vipPageTextContent from './constant';
import useVip from './hooks/useVip';
import VIPWrapper from './style';

const VIPPage = () => {
  const { headingText, faqAccordionData } = vipPageTextContent.faqTextContent;
  const { allVipRanks, vipUser } = useSelector((state) => state.vip);
  const { data } = useVip(allVipRanks, vipUser);
  console.log(data);

  return (
    <VIPWrapper className="vip-wrapper">
      <Box className="vip-page-wrap">
        <Box className="vip-section">
          <Box className="vip-wrap">
            <CustomSectionHeading headingIcon={<RankingIcon />} headingText="VIP" />

            <WelcomeBanner />

            <Box className="vip-steps-grid-box">
              {vipPageTextContent.vipStepsContent.map((step, index) => (
                <Box key={index} className="vip-step-card">
                  <Box className="text-box">
                    <Typography variant="body1" className="vip-step-label-text">
                      {step.labelText}
                    </Typography>
                    <Typography variant="h5" className="vip-step-text">
                      {step.text}
                    </Typography>
                  </Box>

                  <Box className="icon-box">{step.icon}</Box>
                </Box>
              ))}
            </Box>

            <VIPRanking />

            <RealLifePrizes />

            <VIPPerks />

            <FAQSection headingText={headingText} faqAccordionData={faqAccordionData} />
          </Box>
        </Box>
      </Box>
    </VIPWrapper>
  );
};

export default VIPPage;
