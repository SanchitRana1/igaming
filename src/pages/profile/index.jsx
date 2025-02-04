import React from 'react';
import './ProfileSectionStyle.scss';
import './AccountStyle.scss';
import { Box, useMediaQuery } from '@mui/material';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import GeneralDetails from './components/GeneralDetails';
import SecurityDetails from './components/SecurityDetails';
import VerifyDetails from './components/VerifyDetails';
import useProfileHooks from './hooks/useProfileHooks';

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
  const isSmallScreen = useMediaQuery('(max-width: 900px)');
  useProfileHooks();

  return (
    <Box className="account-section">
      <Box className="account-wrap">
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
  );
};

export default ProfileSection;
