import React from 'react';
import { Box } from '@mui/material';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import RankingTabContent from './RankingTabContent';
// import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import vipPageTextContent from '../../constant';
import VIPRankingWrapper from './style';

const { rankingItems } = vipPageTextContent.vipRankingContent;

// Get unique categories from ranking items
const uniqueCategories = [...new Set(rankingItems.map((item) => item.category).filter(Boolean))];

// Build tabs with "All" first and then categories
const formatCategoryForImage = (category) =>
  category
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '');
const tabs = [
  {
    label: 'All',
    value: 0,
    // icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="All" />,
  },
  ...uniqueCategories.map((category, index) => ({
    label: category,
    value: index + 1,
    icon: (
      <img
        src={`/assets/images/stock-images/rank-${formatCategoryForImage(category)}.webp`}
        alt={category}
        onError={(e) => {
          e.currentTarget.onerror = null; // Prevent infinite loop
          e.currentTarget.src = '/assets/images/stock-images/promotion-bg-icon.webp';
        }}
      />
    ),
  })),
];

const tabPanels = tabs.map((tab) => {
  const category = tab.label === 'All' ? null : tab.label;
  return {
    value: tab.value,
    content: <RankingTabContent category={category?.toLowerCase()} />,
  };
});

const VIPRanking = () => {
  const { headingText } = vipPageTextContent.vipRankingContent;

  return (
    <VIPRankingWrapper className="vip-ranking-system-wrapper">
      <Box className="vip-ranking-section">
        <Box className="vip-ranking-wrap">
          <CustomHeading headingText={headingText} />

          <Box className="ranking-tabs-box">
            <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs />
          </Box>
        </Box>
      </Box>
    </VIPRankingWrapper>
  );
};

export default VIPRanking;
