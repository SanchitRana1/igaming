import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import AffiliateIcon from '@assets/icons/Affiliate';
import OverviewTabContent from './components/AffiliateTabContent/OverviewTabContent';
import ReferredUsersTabContent from './components/AffiliateTabContent/ReferredUsersTabContent';
import CampaignsTabContent from './components/AffiliateTabContent/CampaignsTabContent';
import EarningsTabContent from './components/AffiliateTabContent/EarningsTabContent';
import CreateCampaignModal from './components/CreateCampaignModal/CreateCampaignModal';
import useAffiliate from './hooks/useAffiliate';
import AffiliateWrapper from './style';
import { fetchCampaignsStart } from '../../redux-saga/affiliate/affiliate.redux';

const tabs = [
  {
    label: 'Overview',
    href: '#overview',
    value: 0,
  },
  {
    label: 'Referred Users',
    href: '#referredUsers',
    value: 1,
  },
  {
    label: 'Campaigns',
    href: '#campaigns',
    value: 2,
  },
  {
    label: 'Earnings',
    href: '#earnings',
    value: 3,
  },
];

const Affiliate = () => {
  const [activeTab, setActiveTab] = useState(null);
  const dispatch = useDispatch();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const { columns } = useAffiliate([], activeTab);

  useEffect(() => {
    if (activeTab === 2) {
      dispatch(fetchCampaignsStart());
    }
  }, [activeTab, dispatch]);

  const panels = [
    { value: 0, content: <OverviewTabContent /> },
    { value: 1, content: <ReferredUsersTabContent columns={columns} /> },
    { value: 2, content: <CampaignsTabContent /> },
    { value: 3, content: <EarningsTabContent columns={columns} /> },
  ];

  return (
    <AffiliateWrapper className="affiliate-wrapper">
      <Box className="affiliate-page-wrap">
        <Box className="affiliate-section">
          <Box className="affiliate-wrap">
            <CustomSectionHeading headingIcon={<AffiliateIcon />} headingText="Affiliate" />

            <Box className="heading-text-box">
              <Box className="logo-box">
                <img src="/assets/images/stock-images/brand-logo-white.webp" alt="Brand Logo" />
              </Box>
              <Typography variant="h2" className="heading-text">
                Affiliate program
              </Typography>
            </Box>

            <CustomTabs
              tabs={tabs}
              tabPanels={panels}
              useButtonTabs={false}
              defaultValue={0}
              onChange={handleTabChange}
              tabsSubContent={activeTab === 2 ? <CreateCampaignModal /> : null}
            />
          </Box>
        </Box>
      </Box>
    </AffiliateWrapper>
  );
};

export default Affiliate;
