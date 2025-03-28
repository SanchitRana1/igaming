import React, { useState } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import GeneralDetails from './components/GeneralDetails';
import SecurityDetails from './components/SecurityDetails';
import VerifyDetails from './components/VerifyDetails';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '../../assets/icons/Setting';
import ProfileWrapper from './style';
import CommonWrapper from '../style';

const ProfileSection = () => {
  const linkTabs = [
    { label: 'General', value: 0 },
    { label: 'Security', value: 1 },
    { label: 'Verify', value: 2 },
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
              <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Settings" />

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
