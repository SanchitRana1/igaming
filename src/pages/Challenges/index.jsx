import React from 'react';
import { Box } from '@mui/material';
import CustomSectionHeading from '../../components/Common_UI/CustomSectionHeading/CustomSectionHeading';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import ChallengeIcon from '../../assets/icons/Challenge';
import LiveTabContent from './components/LiveTabContent';
import ChallengesWrapper from './style';

const tabs = [{ label: 'Live' }, { label: 'Finished' }, { label: 'My Completed' }];

const tabPanels = [
  { content: <LiveTabContent completed={false} /> },
  { content: <LiveTabContent completed /> },
  // { content: <div>Finished Challenges</div> },
  { content: <div>My Completed</div> },
];

const Challenges = () => {
  console.log();

  return (
    <ChallengesWrapper className="challenges-wrapper">
      <Box className="challenges-page-wrap">
        <Box className="challenges-section">
          <Box className="challenges-wrap">
            <CustomSectionHeading headingIcon={<ChallengeIcon />} headingText="Challenges" />

            <CustomTabs tabs={tabs} tabPanels={tabPanels} />
          </Box>
        </Box>
      </Box>
    </ChallengesWrapper>
  );
};

export default Challenges;
