import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Grid,
  IconButton,
  Skeleton,
  Typography,
} from '@mui/material';
import React from 'react';
import { CaretDownIcon, SignalIcon } from '../../../../assets/icons';
import { ExtraMarketGridWrapper } from '../style';

const MatchLoader = () => (
  <>
    <Box className="team-details-wrap">
      <IconButton className="stats-btn">
        <SignalIcon />
      </IconButton>
      <Box display="flex" alignItems="center" flexDirection="column">
        <Skeleton width="6rem" />
      </Box>
      <Box className="team-details-container">
        <Box className="team-details-box">
          <Box className="team-box">
            <Box className="team-score-box">
              {/* <Typography variant="h1" className="match-score-text">
            0
          </Typography> */}
              <Box className="team-logo-box">
                <Skeleton variant="rounded" height="100%" />
              </Box>
            </Box>
            <Box className="team-text-box">
              <Skeleton width="10rem" />
              {/* <Box className="score-box">
            <Typography className="score-text">
              <SkewCardIcon className="yellow-icon" /> 2
            </Typography>
            <Typography className="score-text">
              <SkewCardIcon className="red-icon" /> 0
            </Typography>
            <Typography className="score-text">
              <FlagIcon /> 3
            </Typography>
          </Box> */}
            </Box>
          </Box>
        </Box>
        {/* <Typography className="hyphen-text">-</Typography> */}
        <Typography noWrap variant="h4" className="vs-text">
          VS
        </Typography>
        <Box className="team-details-box">
          <Box className="team-box">
            <Box className="team-score-box">
              {/* <Typography variant="h1" className="match-score-text">
            1
          </Typography> */}
              <Box className="team-logo-box">
                <Skeleton variant="rounded" height="100%" />
              </Box>
            </Box>
            <Box className="team-text-box">
              <Skeleton width="10rem" />
              {/* <Box className="score-box">
            <Typography className="score-text">
              <SkewCardIcon className="yellow-icon" /> 2
            </Typography>
            <Typography className="score-text">
              <SkewCardIcon className="red-icon" /> 0
            </Typography>
            <Typography className="score-text">
              <FlagIcon /> 3
            </Typography>
          </Box> */}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
    <Box className="odds-filter-btn-box">
      {[ ...Array(5).keys() ].map((item) => (
        <Skeleton key={item} variant="rounded" width="100%" height="2rem" />
      ))}
    </Box>
    {[ ...Array(2).keys() ].map((key) => (
      <Accordion key={key} defaultExpanded>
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
    ))}
  </>
);

export default MatchLoader;
