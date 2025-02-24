import React, { useState } from 'react';
import { Box } from '@mui/material';
import SportsbookOddsWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';

const SportsbookOdsSection = ({ sportsbookAccordion }) => {
  // Initialize with all panel IDs expanded
  const [expandedPanels, setExpandedPanels] = useState(
    sportsbookAccordion.map((_, index) => `panel_Sportsbook_${index}`)
  );

  const handleChange = (panelId) => {
    setExpandedPanels(
      (prev) =>
        prev.includes(panelId)
          ? prev.filter((id) => id !== panelId) // Remove if already expanded
          : [...prev, panelId] // Add if not expanded
    );
  };

  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            {sportsbookAccordion.map((item, index) => {
              const panelId = `panel_Sportsbook_${index}`;
              return (
                <CustomAccordion
                  key={index}
                  panelId={panelId}
                  expanded={expandedPanels.includes(panelId)}
                  onChange={() => handleChange(panelId)}
                  titleText={item.title}
                  accordionContent={<p>{item.content}</p>}
                />
              );
            })}
          </Box>
        </Box>
      </Box>
    </SportsbookOddsWrapper>
  );
};

export default SportsbookOdsSection;
