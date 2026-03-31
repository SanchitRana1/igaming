import React from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
  const formatCategoryForImage = (category) =>
    category
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '');

  const toCamelCase = (str) => str.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());

  const newTabs = [
    { label: t('all'), value: 0, key: 'all' },
    ...(Array.isArray(vipRanks) && vipRanks.length > 0
      ? vipRanks.map((rank) => ({
          label: t(toCamelCase(rank.name)) || rank.name,
          value: rank.id,
          key: rank.name,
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
    const category = tab.key === 'all' ? null : tab.key;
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
          <CustomHeading headingText={t('betskiVipRankingSystem')} />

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
