import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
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
import {
  fetchCampaignsStart,
  fetchAffiliateDetailsStart,
  fetchEarningsStart,
} from '../../redux-saga/affiliate/affiliate.redux';
import useClaimEarnings from './hooks/useClaimEarnings';

const Affiliate = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(null);
  const dispatch = useDispatch();
  const { referredUsers } = useSelector((state) => state.affiliate);
  const { isLoggedIn } = useSelector((state) => state.auth);

  const tabs = [
    {
      label: t('overview'),
      href: '#overview',
      value: 0,
    },
    {
      label: t('referredUsers'),
      href: '#referredUsers',
      value: 1,
    },
    {
      label: t('campaigns'),
      href: '#campaigns',
      value: 2,
    },
    {
      label: t('earnings'),
      href: '#earnings',
      value: 3,
    },
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const referredUsersArray = Array.isArray(referredUsers) ? referredUsers : [];

  const { columns, data } = useAffiliate(referredUsersArray, activeTab);

  const { columns: earningsColumns, data: earningsData } = useClaimEarnings();

  useEffect(() => {
    if (activeTab === 2 && isLoggedIn) {
      dispatch(fetchCampaignsStart());
    }
  }, [activeTab, dispatch, isLoggedIn]);

  useEffect(() => {
    if ((activeTab === 0 || activeTab === null) && isLoggedIn) {
      dispatch(fetchAffiliateDetailsStart());
    }
  }, [activeTab, dispatch, isLoggedIn]);

  useEffect(() => {
    if (activeTab === 3 && isLoggedIn) {
      dispatch(fetchEarningsStart());
    }
  }, [activeTab, dispatch, isLoggedIn]);

  const panels = [
    { value: 0, content: <OverviewTabContent setActiveTab={setActiveTab} /> },
    { value: 1, content: <ReferredUsersTabContent columns={columns} data={data} /> },
    { value: 2, content: <CampaignsTabContent /> },
    { value: 3, content: <EarningsTabContent columns={earningsColumns} data={earningsData} /> },
  ];

  return (
    <AffiliateWrapper className="affiliate-wrapper">
      <Box className="affiliate-page-wrap">
        <Box className="affiliate-section">
          <Box className="affiliate-wrap">
            <CustomSectionHeading headingIcon={<AffiliateIcon />} headingText={t('affiliate')} />

            <Box className="heading-text-box">
              <Box className="logo-box">
                <img src="/assets/images/stock-images/brand-logo-white.webp" alt={t('brandLogo')} />
              </Box>
              <Typography variant="h2" className="heading-text">
                {t('affiliateProgram')}
              </Typography>
            </Box>

            <CustomTabs
              tabs={tabs}
              tabPanels={panels}
              useButtonTabs={false}
              defaultValue={activeTab ?? 0}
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
