import React from 'react';
import { Box } from '@mui/material';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import AllPromotionTabContent from './components/PromotionTabContent/AllPromotionTabContent';
import CasinoPromotionTabContent from './components/PromotionTabContent/CasinoPromotionTabContent';
import SportsPromotionTabContent from './components/PromotionTabContent/SportsPromotionTabContent';
import GiftBoxIcon from '../../assets/icons/Gift-Box';
import PromotionsWrapper from './style';

const tabs = [
  { label: 'All', value: 0 },
  { label: 'Casino', value: 1 },
  { label: 'Sports', value: 2 },
];

const tabPanels = [
  { content: <AllPromotionTabContent />, value: 0 },
  { content: <CasinoPromotionTabContent />, value: 1 },
  { content: <SportsPromotionTabContent />, value: 2 },
];

const PromotionsSection = () => {
  const handleChange = (event, newValue) => {
    console.log('Selected Tab:', newValue);
  };

  return (
    <PromotionsWrapper className="promotions-wrapper">
      <Box className="promotions-page-wrap">
        <Box className="promotions-section">
          <Box className="promotions-wrap">
            <CustomSectionHeading headingIcon={<GiftBoxIcon />} headingText="All Promotions" />

            <Box className="promotions-box">
              <CustomTabs tabs={tabs} tabPanels={tabPanels} useButtonTabs onChange={handleChange} defaultValue={0} />
            </Box>
          </Box>
        </Box>
      </Box>
    </PromotionsWrapper>
  );
};

export default PromotionsSection;
