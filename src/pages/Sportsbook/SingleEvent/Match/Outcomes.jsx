import React from 'react';
import { Box } from '@mui/material';
import Outcome from './Outcome';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { OddsButtonWrapper } from '../../../../style';

const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

const Outcomes = ({ outcomes, is2Column, market, marketName, betStatus, isLive, isMarketActive, providerMatchId }) => {
  // Flatten the nested array to simplify layout
  const flatOutcomes = outcomes?.flat() || [];
  return (
    <OddsButtonWrapper className="odds-button-wrapper">
      <Box className={`odds-btn-grid-box ${is2Column ? 'column-2' : 'column-3'}`}>
        {LockStatus
          ? flatOutcomes.length
            ? flatOutcomes.map((outcome) => (
                <Outcome
                  key={outcome?.id || outcome?.outcomeId} // Always good to add a key
                  outcome={outcome}
                  is2Column={is2Column}
                  market={market}
                  marketName={marketName}
                  betStatus={betStatus}
                  isLive={isLive}
                  isMarketActive={isMarketActive}
                  outcomeslength={flatOutcomes.length}
                  providerMatchId={providerMatchId}
                />
              ))
            : Array.from({ length: 2 }).map((_, i) => (
                <React.Fragment key={i}>
                  <CustomButton buttonType="quaternary" disabled fullWidth className="locked-market-btn odds-btn">
                    Suspended
                  </CustomButton>
                </React.Fragment>
              ))
          : flatOutcomes?.map((outcome) => (
              <Outcome
                key={outcome?.id || outcome?.outcomeId} // Always good to add a key
                outcome={outcome}
                is2Column={is2Column}
                market={market}
                marketName={marketName}
                betStatus={betStatus}
                isLive={isLive}
                isMarketActive={isMarketActive}
                outcomeslength={flatOutcomes.length}
                providerMatchId={providerMatchId}
              />
            ))}
      </Box>
    </OddsButtonWrapper>
  );
};

export default Outcomes;
