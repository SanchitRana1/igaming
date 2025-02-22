import React from 'react';
import { AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import AccordionWrapper from './style';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';

const CustomAccordion = (props) => {
  const {
    panelId,
    expanded,
    onChange,
    disabled,
    titleText,
    accordionContent,
    expandIcon = <ChevronDownIcon />,
  } = props;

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
    <AccordionWrapper expanded={expanded} onChange={onChange} disabled={disabled} className="accordion">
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
    </AccordionWrapper>
  );
};

export default CustomAccordion;
