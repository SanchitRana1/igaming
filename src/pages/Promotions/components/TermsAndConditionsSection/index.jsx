import React, { useState } from 'react';
import { Box } from '@mui/material';
import FAQWrapper from './style';
import CustomAccordion from '../../../../components/Common_UI/CustomAccordion/CustomAccordion';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';

const TermsAndConditionsSection = ({ headingText, termsData = [], noMargin }) => {
  const [expandedPanels, setExpandedPanels] = useState({}); // Store multiple expanded states

  const handleAccordionChange = (panelId) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId], // Toggle only the clicked panel
    }));
  };

  return (
    <FAQWrapper className="faq-wrapper" noMargin={noMargin}>
      <Box className="faq-section">
        <Box className="faq-wrap">
          {headingText && <CustomHeading headingText={headingText} />}

          <Box className="faq-box">
            {termsData?.map(({ id, title, content }) => (
              <CustomAccordion
                key={id}
                panelId={id}
                expanded={!!expandedPanels[id]}
                onChange={() => handleAccordionChange(id)}
                disabled={false}
                titleText={title}
                accordionContent={
                  typeof content === 'string' ? (
                    <Box
                      sx={{
                        '& p': { marginBottom: '0.25rem' },
                        '& ul': { paddingLeft: '1.2rem', marginBottom: '0.25rem' },
                        '& li': { marginBottom: '0.5rem' },
                      }}
                      dangerouslySetInnerHTML={{ __html: content }}
                    />
                  ) : (
                    content
                  )
                }
              />
            ))}
          </Box>
        </Box>
      </Box>
    </FAQWrapper>
  );
};

export default TermsAndConditionsSection;
