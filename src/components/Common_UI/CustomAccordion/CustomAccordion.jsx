import React from 'react';
import { AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import AccordionWrapper from './style';
import ChevronDownIcon from '../../../assets/icons/Chevron-Down';

const CustomAccordion = ({
  panelId,
  expanded,
  defaultExpanded,
  onChange,
  disabled,
  titleText,
  accordionContent,
  count,
  expandIcon = <ChevronDownIcon />,
  tableContent,
  className,
  titleSx,
}) => (
  <AccordionWrapper
    expanded={expanded}
    defaultExpanded={defaultExpanded}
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
      <Typography variant="h6" className="title-text" sx={titleSx}>
        {titleText}
      </Typography>
      {count && (
        <Box component="span" className="count-chip">
          {count}
        </Box>
      )}
      {tableContent && tableContent}
    </AccordionSummary>
    <AccordionDetails className="accordion-body">
      {typeof accordionContent === 'string' ? (
        <Typography variant="body2" className="accordion-content" style={{ whiteSpace: 'pre-line' }}>
          {accordionContent}
        </Typography>
      ) : (
        accordionContent
      )}
    </AccordionDetails>
  </AccordionWrapper>
);

export default CustomAccordion;
