import React from 'react';
import { Button, Grid, SvgIcon } from '@mui/material';
// import { ExtraMarketGridWrapper } from '../style';
import Outcome from './Outcome';

const Outcomes = ({ outcomes, is2Column, market, marketName, betStatus, isLive, isMarketActive }) => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>
    {outcomes?.length ? (
      outcomes?.map((outcomeArr, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <Grid key={index} className={`market-grid-body ${is2Column ? 'two-column' : ''}`}>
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
            />
          ))}
        </Grid>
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
  </>
);

export default Outcomes;
