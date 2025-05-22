import React from 'react';
import { Box } from '@mui/material';
// import { ExtraMarketGridWrapper } from '../style';
import Outcome from './Outcome';
import LockIcon from '../../../../assets/icons/Lock';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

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
        <CustomButton buttonType="quaternary" disabled>
          <LockIcon />
        </CustomButton>
        <CustomButton buttonType="quaternary" disabled>
          <LockIcon />
        </CustomButton>
        <CustomButton buttonType="quaternary" disabled>
          <LockIcon />
        </CustomButton>
      </>
    )}
  </Box>
);

export default Outcomes;
