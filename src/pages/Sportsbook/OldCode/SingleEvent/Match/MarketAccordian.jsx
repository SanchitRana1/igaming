/* eslint-disable react-refresh/only-export-components */
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import React, { memo } from 'react';
import { getFormattedOutcomes, isAllOutcomesLocked } from '../../../../../helpers/sportsBookHelper';
// import { CaretDownIcon } from '../../../../assets/icons';
import Outcomes from './Outcomes';

const MarketAccordian = ({ market, isLive, betStatus, isMarketActive, is2Column, marketName, specifier }) => {
  const isOutcomesLocked = isAllOutcomesLocked(market.outcome);
  const formattedOutcomes = getFormattedOutcomes(market.outcome, is2Column, true, specifier);

  if (!formattedOutcomes.length) {
    return null;
  }

  return isMarketActive && !isOutcomesLocked ? (
    <Accordion defaultExpanded>
      <AccordionSummary aria-controls="panel1-content" id="panel1-header">
        <Box className="text-box">
          <Typography variant="subtitle1">{marketName || ''}</Typography>
          CaretDownIcon{' '}
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Outcomes
          isMarketActive={isMarketActive}
          market={market}
          outcomes={formattedOutcomes}
          is2Column={is2Column}
          marketName={marketName}
          isLive={isLive}
          betStatus={betStatus}
        />
      </AccordionDetails>
    </Accordion>
  ) : null;
};

export default memo(MarketAccordian);
