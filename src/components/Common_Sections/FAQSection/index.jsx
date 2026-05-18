import React, { useState } from 'react';
import { Box } from '@mui/material';
import FAQWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';
import CustomHeading from '../../Common_UI/CustomHeading/CustomHeading';

const FAQSection = ({ headingText, faqAccordionData = [] }) => {
  const [expandedPanels, setExpandedPanels] = useState({}); // Store multiple expanded states

  const handleAccordionChange = (panelId) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId], // Toggle only the clicked panel
    }));
  };

  return (
    <FAQWrapper className="faq-wrapper">
      <Box className="faq-section">
        <Box className="faq-wrap">
          {headingText && <CustomHeading headingText={headingText} />}

          <Box className="faq-box">
            {faqAccordionData.map(({ id, title, content }) => (
              <CustomAccordion
                key={id}
                panelId={id}
                expanded={!!expandedPanels[id]} // Convert undefined to false
                onChange={() => handleAccordionChange(id)}
                disabled={false}
                titleText={title}
                accordionContent={content}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </FAQWrapper>
  );
};

export default FAQSection;
