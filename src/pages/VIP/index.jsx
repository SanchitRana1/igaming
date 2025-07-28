import React, { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import WelcomeBanner from './components/WelcomeBanner';
import VIPRanking from './components/VIPRanking';
import RealLifePrizes from './components/RealLifePrizes';
import VIPMillionDollarClub from './components/VIPMillionDollarClub';
import VIPPerks from './components/VIPPerks';
import FAQSection from '../../components/Common_Sections/FAQSection';
import CrownVIPIcon from '../../assets/icons/Crown-VIP';
import vipPageTextContent from './constant';
import VIPWrapper from './style';
import {
  fetchAllVipRanksStart,
  fetchAllVipSubcategoriesStart,
  fetchVipUserStart,
} from '../../redux-saga/vip/vip.redux';

const VIPPage = () => {
  const { headingText, faqAccordionData } = vipPageTextContent.faqTextContent;
  const dispatch = useDispatch();
  // const { handleOpen } = useAuthHooks();

  const { isLoggedIn } = useSelector((state) => state.auth);
  const { allVipRanks, vipUser, allVipSubcategories } = useSelector((state) => state.vip);
  useEffect(() => {
    if (!allVipRanks) {
      dispatch(fetchAllVipRanksStart());
    }
  }, [allVipRanks, dispatch]);

  useEffect(() => {
    if (!allVipSubcategories) {
      dispatch(fetchAllVipSubcategoriesStart());
    }
  }, [allVipSubcategories, dispatch]);

  // Fetch vip user when logged in OR when vipUser changes
  useEffect(() => {
    if (isLoggedIn) {
      // if (!prevVipUserRef.current || !isEqual(prevVipUserRef.current, vipUser)) {
      dispatch(fetchVipUserStart());
      // prevVipUserRef.current = vipUser;
      // }
    }
  }, [isLoggedIn, vipUser?.progress, dispatch]);

  return (
    <VIPWrapper className="vip-wrapper">
      <Box className="vip-page-wrap">
        <Box className="vip-section">
          <Box className="vip-wrap">
            <CustomSectionHeading headingIcon={<CrownVIPIcon />} headingText="VIP" />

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

            <VIPRanking vipRanks={allVipRanks} vipSubCategories={allVipSubcategories} />

            <RealLifePrizes />

            <VIPPerks />

            <VIPMillionDollarClub />

            <FAQSection headingText={headingText} faqAccordionData={faqAccordionData} />
          </Box>
        </Box>
      </Box>
    </VIPWrapper>
  );
};

export default VIPPage;
