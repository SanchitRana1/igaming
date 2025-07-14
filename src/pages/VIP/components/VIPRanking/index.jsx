import React from 'react';
import { Box } from '@mui/material';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import RankingTabContent from './RankingTabContent';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import vipPageTextContent from '../../constant';
import VIPRankingWrapper from './style';

const tabs = [
  { label: 'All', value: 0 },
  { label: 'Bronze', value: 1, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
  { label: 'Silver', value: 2, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
  { label: 'Gold', value: 3, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
  { label: 'Platinum', value: 4, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
  { label: 'Diamond', value: 5, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
  {
    label: 'Double Diamond',
    value: 6,
    icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" />,
  },
  {
    label: 'Pink Diamond',
    value: 7,
    icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" />,
  },
  { label: 'Red Diamond', value: 8, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
  {
    label: 'Blue Diamond',
    value: 9,
    icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" />,
  },
  { label: 'Onyx', value: 10, icon: <img src="/assets/images/stock-images/promotion-bg-icon.webp" alt="User" /> },
];

const tabPanels = [
  { value: 0, content: <RankingTabContent /> },
  { value: 1, content: <RankingTabContent /> },
  { value: 2, content: <DataNotFound label="No Ranking Available" /> },
  { value: 3, content: <DataNotFound label="No Ranking Available" /> },
  { value: 4, content: <DataNotFound label="No Ranking Available" /> },
  { value: 5, content: <DataNotFound label="No Ranking Available" /> },
  { value: 6, content: <DataNotFound label="No Ranking Available" /> },
  { value: 7, content: <DataNotFound label="No Ranking Available" /> },
  { value: 8, content: <DataNotFound label="No Ranking Available" /> },
  { value: 9, content: <DataNotFound label="No Ranking Available" /> },
  { value: 10, content: <DataNotFound label="No Ranking Available" /> },
];

const VIPRanking = () => {
  const { headingText } = vipPageTextContent.vipRankingContent;

  return (
    <VIPRankingWrapper className="vip-ranking-system-wrapper">
      <Box className="vip-ranking-section">
        <Box className="vip-ranking-wrap">
          <CustomHeading headingText={headingText} />

          <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs />
        </Box>
      </Box>
    </VIPRankingWrapper>
  );
};

export default VIPRanking;
