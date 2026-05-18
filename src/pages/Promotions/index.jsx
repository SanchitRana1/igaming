import React from 'react';
import { Box } from '@mui/material';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import AllPromotionTabContent from './components/PromotionTabContent/AllPromotionTabContent';
import CasinoPromotionTabContent from './components/PromotionTabContent/CasinoPromotionTabContent';
import SportsPromotionTabContent from './components/PromotionTabContent/SportsPromotionTabContent';
import GiftBoxIcon from '../../assets/icons/Gift-Box';
import PromotionsWrapper from './style';
import usePromotionsList from './hooks/usePromotionsList';

const PromotionsSection = () => {
  const {
    allpromotions,
    currentPage,
    handlePromotionEvent,
    // handlePreviousPage,
    // handleNextPage,
    totalPages,
    loading,
    handleCategory,
  } = usePromotionsList();
  // const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  // || process.env.NODE_ENV;

  const handleChange = (event, newValue) => {
    // console.log('Selected Tab:', newValue);
    handleCategory(newValue);
  };

  console.log('Promotions Section:', {
    // allpromotions,
    currentPage,
    totalPages,
    // loading,
  });

  const tabs = [
    { label: 'All', value: 0 },
    { label: 'Casino', value: 1 },
    // commented_sports
    {
      label: 'Sports',
      value: 2,
      // ...(environment === 'production' ? { disabled: true } : {}),
    },
  ];

  const tabPanels = [
    {
      content: (
        <AllPromotionTabContent
          allpromotions={allpromotions}
          handlePromotionEvent={handlePromotionEvent}
          loading={loading}
        />
      ),
      value: 0,
    },
    {
      content: (
        <CasinoPromotionTabContent
          allpromotions={allpromotions}
          handlePromotionEvent={handlePromotionEvent}
          loading={loading}
        />
      ),
      value: 1,
    },
    {
      content: (
        <SportsPromotionTabContent
          allpromotions={allpromotions}
          handlePromotionEvent={handlePromotionEvent}
          loading={loading}
        />
      ),
      value: 2,
    },
  ];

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
