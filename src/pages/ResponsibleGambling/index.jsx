import React, { useState } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import AffiliateIcon from '../../assets/icons/Affiliate';
import ResponsibleGamblingWrapper from './style';
import { CommonWrapper } from '../style';
import SmartGambling from './components/SmartGambling';
import SelfExclusion from './components/SelfExclusion';
import GamblingLimits from './components/GamblingLimits';

const ResponsibleGamblingSection = () => {
  const theme = useTheme();
  const linkTabs = [
    { label: 'Smart Gambling', value: 0 },
    { label: 'Self Exclusion', value: 1 },
    { label: 'Gambling Limits', value: 2 },
  ];

  const linkTabPanels = [
    { content: <SmartGambling />, value: 0 },
    { content: <SelfExclusion />, value: 1 },
    { content: <GamblingLimits />, value: 2 },
  ];

  const [activeTab, setActiveTab] = useState(linkTabs[2].value);
  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <CommonWrapper className="common-wrapper">
      <ResponsibleGamblingWrapper className="responsible-gambling-wrapper">
        <Box className="responsible-gambling-page-wrap">
          <Box className="responsible-gambling-section">
            <Box className="responsible-gambling-wrap">
              <CustomSectionHeading headingIcon={<AffiliateIcon />} headingText="Responsible Gambling" />

              <CustomTabs
                tabs={linkTabs}
                tabPanels={linkTabPanels}
                defaultValue={activeTab}
                onChange={handleTabChange}
                useButtonTabs={false}
                orientation={isSmallScreen ? 'horizontal' : 'vertical'}
                className="responsible-gambling-tabs-wrapper"
              />
            </Box>
          </Box>
        </Box>
      </ResponsibleGamblingWrapper>
    </CommonWrapper>
  );
};

export default ResponsibleGamblingSection;
