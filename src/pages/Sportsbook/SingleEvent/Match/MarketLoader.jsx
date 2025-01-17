import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Grid, Skeleton } from '@mui/material';
import React from 'react';
import { CaretDownIcon } from '../../../../assets/icons';
import { ExtraMarketGridWrapper } from '../style';

const MarketLoader = () => (
  <>
    <Accordion defaultExpanded>
      <AccordionSummary aria-controls="panel1-content" id="panel1-header">
        <Box className="text-box">
          <Skeleton width="10rem" />
          <CaretDownIcon />
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <ExtraMarketGridWrapper>
          {[ ...Array(3).keys() ].map((item) => (
            <Grid key={item} className="market-grid-body">
              <Button>
                <Skeleton width="100%" />
              </Button>
              <Button>
                <Skeleton width="100%" />
              </Button>
              <Button>
                <Skeleton width="100%" />
              </Button>
            </Grid>
          ))}
        </ExtraMarketGridWrapper>
      </AccordionDetails>
    </Accordion>
    <Accordion defaultExpanded>
      <AccordionSummary aria-controls="panel1-content" id="panel1-header">
        <Box className="text-box">
          <Skeleton width="10rem" />
          <CaretDownIcon />
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <ExtraMarketGridWrapper>
          {[ ...Array(5).keys() ].map((item) => (
            <Grid key={item} className="market-grid-body two-column">
              <Button>
                <Skeleton width="100%" />
              </Button>
              <Button>
                <Skeleton width="100%" />
              </Button>
            </Grid>
          ))}
        </ExtraMarketGridWrapper>
      </AccordionDetails>
    </Accordion>
  </>
);
export default MarketLoader;
