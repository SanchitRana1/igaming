import React, { useState } from 'react';
import { Box } from '@mui/material';
import SportsbookOdsWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';

const SportsbookOdsSection = ({ sportsbookAccordion = [] }) => {
  const [expandedPanels, setExpandedPanels] = useState({});

  const handleChange = (panelId) => setExpandedPanels((prev) => ({ ...prev, [panelId]: !prev[panelId] }));

  return (
    <SportsbookOdsWrapper className="sportsbook-ods-wrapper">
      <Box className="sportsbook-ods-section">
        <Box className="sportsbook-ods-wrap">
          <Box className="sportsbook-ods-box">
            {sportsbookAccordion.length > 0 && (
              <CustomAccordion
                panelId="panel_Sportsbook"
                /* eslint-disable-next-line dot-notation */
                expanded={expandedPanels['panel_Sportsbook'] || false}
                onChange={() => handleChange('panel_Sportsbook')}
                titleText="Heading"
                accordionContent="Content"
              />
            )}
          </Box>
        </Box>
      </Box>
    </SportsbookOdsWrapper>
  );
};

export default SportsbookOdsSection;
