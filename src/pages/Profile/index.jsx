import React, { useState } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import UserIcon from '../../assets/icons/User';
import GeneralDetails from './components/GeneralDetails';
import SecurityDetails from './components/SecurityDetails';
import VerifyDetails from './components/VerifyDetails';
import ProfileWrapper from './style';
import { CommonWrapper } from '../style';

const ProfileSection = () => {
  const { t } = useTranslation();
  const linkTabs = [
    { label: t('general'), value: 0 },
    { label: t('security'), value: 1 },
    { label: t('verify'), value: 2 },
  ];
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(linkTabs[0].value);
  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  const linkTabPanels = [
    { content: <GeneralDetails />, value: 0 },
    { content: <SecurityDetails />, value: 1 },
    { content: <VerifyDetails handleTabChange={handleTabChange} />, value: 2 },
  ];

  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <CommonWrapper className="common-wrapper">
      <ProfileWrapper className="profile-wrapper">
        <Box className="profile-page-wrap">
          <Box className="account-section">
            <Box className="account-wrap">
              <CustomSectionHeading headingIcon={<UserIcon />} headingText={t('profile')} />

              <CustomTabs
                tabs={linkTabs}
                tabPanels={linkTabPanels}
                defaultValue={activeTab}
                onChange={handleTabChange}
                useButtonTabs={false}
                orientation={isSmallScreen ? 'horizontal' : 'vertical'}
                className="account-tabs-wrapper"
              />
            </Box>
          </Box>
        </Box>
      </ProfileWrapper>
    </CommonWrapper>
  );
};

export default ProfileSection;
