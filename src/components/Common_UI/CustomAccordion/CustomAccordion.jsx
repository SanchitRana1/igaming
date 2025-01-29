import React from 'react';
import './CustomAccordionStyle.scss';
import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';

const CustomAccordion = ({
  panelId,
  expanded,
  onChange,
  disabled,
  titleText,
  accordionContent,
  expandIcon = <ChevronDownIcon />,
}) => {
  console.log();

  // const [expandedPanels, setExpandedPanels] = useState({});

  // const handleChange = (panelId) => {
  //   setExpandedPanels((prev) => {
  //     if (singleExpand) {
  //       return { [panelId]: !prev[panelId] }; // Single expand mode
  //     }
  //     return { ...prev, [panelId]: !prev[panelId] }; // Multi-expand mode
  //   });
  // };

  return (
    <Accordion expanded={expanded} onChange={onChange} disabled={disabled} className="accordion">
      <AccordionSummary
        expandIcon={expandIcon}
        aria-controls={`${panelId}-content`}
        id={`${panelId}-header`}
        className="accordion-header"
      >
        <Typography variant="h6" className="title-text">
          {titleText}
        </Typography>
      </AccordionSummary>
      <AccordionDetails className="accordion-body">{accordionContent}</AccordionDetails>
    </Accordion>
  );
};

export default CustomAccordion;
