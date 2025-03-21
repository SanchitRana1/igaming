import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import GeneralDetails from './components/GeneralDetails';
import SecurityDetails from './components/SecurityDetails';
import VerifyDetails from './components/VerifyDetails';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '../../assets/icons/Setting';
import ProfileWrapper from './style';
import CommonWrapper from '../style';

const linkTabs = [
  { label: 'General', href: '/general' },
  { label: 'Security', href: '/security' },
  { label: 'Verify', href: '/verify' },
];

const linkTabPanels = [
  { content: <GeneralDetails /> },
  { content: <SecurityDetails /> },
  { content: <VerifyDetails /> },
];

const ProfileSection = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <CommonWrapper className="common-wrapper">
      <ProfileWrapper className="profile-wrapper">
        <Box className="account-section">
          <Box className="account-wrap">
            <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Settings" />

            <CustomTabs
              tabs={linkTabs}
              tabPanels={linkTabPanels}
              defaultValue={0}
              useButtonTabs={false}
              orientation={isSmallScreen ? 'horizontal' : 'vertical'}
              className="account-tabs-wrapper"
            />
          </Box>
        </Box>
      </ProfileWrapper>
    </CommonWrapper>
  );
};

export default ProfileSection;
