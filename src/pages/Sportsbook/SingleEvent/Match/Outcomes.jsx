import React from 'react';
import { Box, Button, SvgIcon } from '@mui/material';
// import { ExtraMarketGridWrapper } from '../style';
import Outcome from './Outcome';

const Outcomes = ({ outcomes, is2Column, market, marketName, betStatus, isLive, isMarketActive }) => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <Box className={`sportsbook-markets-odds-container ${is2Column ? 'two-column' : ''}`}>
    {outcomes?.length ? (
      outcomes?.map((outcomeArr, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <React.Fragment key={index}>
          {outcomeArr?.map((outcome) => (
            <Outcome
              key={`${outcome.outcomeId}-${outcome.providerOutcomeId}-${outcome.matchMarketId}`}
              outcome={outcome}
              is2Column={is2Column}
              market={market}
              marketName={marketName}
              betStatus={betStatus}
              isLive={isLive}
              isMarketActive={isMarketActive}
              outcomeslength={outcomes?.length}
            />
          ))}
        </React.Fragment>
      ))
    ) : (
      <>
        <Button disabled>
          <SvgIcon>Lock</SvgIcon>
        </Button>
        <Button disabled>
          <SvgIcon>Lock</SvgIcon>
        </Button>
        <Button disabled>
          <SvgIcon>Lock</SvgIcon>
        </Button>
      </>
    )}
  </Box>
);

export default Outcomes;
