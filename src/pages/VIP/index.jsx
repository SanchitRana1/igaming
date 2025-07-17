import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import LandingSimpleBannerSection from '../../components/Common_Sections/LandingSimpleBannerSection';
import VIPRanking from './components/VIPRanking';
import RankingIcon from '../../assets/icons/Ranking';
import VIPPerks from './components/VIPPerks';
import FAQSection from '../../components/Common_Sections/FAQSection';
import vipPageTextContent from './constant';
import VIPWrapper from './style';
import useAuthHooks from '../../components/layout/Header/hooks/useAuthHooks';
import useVip from './hooks/useVip';

const VIPPage = () => {
  const { characterImgSrc, bgImgSrc, titleText, paraText, btnText, customContent } =
    vipPageTextContent.vipBannerContent;
  const { headingText, faqAccordionData } = vipPageTextContent.faqTextContent;
  const { isLoggedIn } = useSelector((state) => state.auth);
  const bannerProps = isLoggedIn
    ? { customContent } // If logged in, pass customContent
    : { titleText, paraText, btnText };
  const navigate = useNavigate();
  const { handleOpen } = useAuthHooks();
  const { allVipRanks, vipUser } = useSelector((state) => state.vip);
  const { data } = useVip(allVipRanks, vipUser);
  console.log(data);

  return (
    <VIPWrapper className="vip-wrapper">
      <Box className="vip-page-wrap">
        <Box className="vip-section">
          <Box className="vip-wrap">
            <CustomSectionHeading headingIcon={<RankingIcon />} headingText="VIP" />

            <LandingSimpleBannerSection
              characterImgSrc={characterImgSrc}
              bgImgSrc={bgImgSrc}
              buttonType="secondary"
              onClick={(e) => {
                if (!isLoggedIn) {
                  e.preventDefault();
                  handleOpen('Login');
                } else {
                  navigate('/vip');
                }
              }}
              {...bannerProps}
            />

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

            <VIPPerks />

            <FAQSection headingText={headingText} faqAccordionData={faqAccordionData} />
          </Box>
        </Box>
      </Box>
    </VIPWrapper>
  );
};

export default VIPPage;
