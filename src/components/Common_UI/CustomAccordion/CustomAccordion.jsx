import React from 'react';
import { AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import AccordionWrapper from './style';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';

const CustomAccordion = ({
  panelId,
  expanded,
  onChange,
  disabled,
  titleText,
  accordionContent,
  count,
  expandIcon = <ChevronDownIcon />,
  tableContent,
  className,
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
    <AccordionWrapper
      expanded={expanded}
      onChange={onChange}
      disabled={disabled}
      elevation={0}
      className={`accordion ${className}`}
    >
      <AccordionSummary
        expandIcon={expandIcon}
        aria-controls={`${panelId}-content`}
        id={`${panelId}-header`}
        className="accordion-header"
      >
        <Typography variant="h6" className="title-text">
          {titleText}
        </Typography>
        {count && (
          <Box component="span" className="count-chip">
            {count}
          </Box>
        )}
        {tableContent && tableContent}
      </AccordionSummary>
      <AccordionDetails className="accordion-body">{accordionContent}</AccordionDetails>
      {/* <AccordionDetails className="accordion-body">
        <Typography
          variant="body2"
          className="accordion-content"
          dangerouslySetInnerHTML={{ __html: accordionContent }}
        />
      </AccordionDetails> */}
    </AccordionWrapper>
  );
};

export default CustomAccordion;
