import React from 'react';
import { Box } from '@mui/material';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import RankingTabContent from './RankingTabContent';
// import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
// import vipPageTextContent from '../../constant';
import VIPRankingWrapper from './style';

// const { rankingItems } = vipPageTextContent.vipRankingContent;

// Get unique categories from ranking items
// const uniqueCategories = [...new Set(rankingItems.map((item) => item.category).filter(Boolean))];

// const tabs = [
//   {
//     label: 'All',
//     value: 0,
//     // icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="All" />,
//   },
//   ...uniqueCategories.map((category, index) => ({
//     label: category,
//     value: index + 1,
//     icon: (
//       <img
//         src={`/assets/images/stock-images/rank-${formatCategoryForImage(category)}.webp`}
//         alt={category}
//         onError={(e) => {
//           e.currentTarget.onerror = null; // Prevent infinite loop
//           e.currentTarget.src = '/assets/images/stock-images/promotion-bg-icon.webp';
//         }}
//       />
//     ),
//   })),
// ];

const VIPRanking = ({ vipRanks, vipSubCategories }) => {
  const formatCategoryForImage = (category) =>
    category
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '');

  const newTabs = [
    { label: 'All', value: 0 },
    ...(Array.isArray(vipRanks) && vipRanks.length > 0
      ? vipRanks.map((rank) => ({
          label: rank.name,
          value: rank.id,
          icon: (
            <img
              src={rank.imageUrl || `/assets/images/stock-images/rank-${formatCategoryForImage(rank.name)}.webp`}
              alt={rank.name}
              onError={(e) => {
                e.currentTarget.onerror = null; // Prevent infinite loop
                e.currentTarget.src = '/assets/images/stock-images/promotion-bg-icon.webp';
              }}
              style={{ width: '24px', height: '24px' }} // optional styling
            />
          ),
        }))
      : []),
  ];

  const tabPanels = newTabs?.map((tab) => {
    const category = tab.label === 'All' ? null : tab.label;
    return {
      value: tab.value,
      content: (
        <RankingTabContent
          category={category?.toLowerCase()}
          vipSubCategories={vipSubCategories}
          vipCategories={vipRanks}
        />
      ),
    };
  });

  return (
    <VIPRankingWrapper className="vip-ranking-system-wrapper">
      <Box className="vip-ranking-section">
        <Box className="vip-ranking-wrap">
          <CustomHeading headingText="Betski VIP Ranking System" />

          <Box className="ranking-tabs-box">
            <CustomTabs tabs={newTabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs />
          </Box>
          {/* <CustomTabs tabs={newTabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs /> */}
        </Box>
      </Box>
    </VIPRankingWrapper>
  );
};

export default VIPRanking;
