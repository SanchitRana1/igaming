import React from 'react';
import { Box } from '@mui/material';
import Outcome from './Outcome';
import LockIcon from '../../../../assets/icons/Lock';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { OddsButtonWrapper } from '../../../../style';

const Outcomes = ({ outcomes, is2Column, market, marketName, betStatus, isLive, isMarketActive }) => {
  // Flatten the nested array to simplify layout
  const flatOutcomes = outcomes?.flat() || [];

  return (
    <OddsButtonWrapper className="odds-button-wrapper">
      <Box className={`odds-btn-grid-box ${flatOutcomes.length > 2 ? 'column-3' : 'column-2'}`}>
        {flatOutcomes.length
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
              />
            ))
          : Array.from({ length: 2 }).map((_, i) => (
              <Box
                key={i}
                sx={{
                  width: '50%',
                  padding: '4px',
                  boxSizing: 'border-box',
                }}
              >
                <CustomButton buttonType="quaternary" disabled fullWidth>
                  <LockIcon />
                </CustomButton>
              </Box>
            ))}
      </Box>
    </OddsButtonWrapper>
  );
};

export default Outcomes;
