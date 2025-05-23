import React from 'react';
import { Box } from '@mui/material';
import Outcome from './Outcome';
import LockIcon from '../../../../assets/icons/Lock';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Outcomes = ({ outcomes, is2Column, market, marketName, betStatus, isLive, isMarketActive }) => {
  // Flatten the nested array to simplify layout
  const flatOutcomes = outcomes?.flat() || [];

  return (
    <Box className="sportsbook-markets-odds-container">
      {flatOutcomes.length
        ? flatOutcomes.map((outcome) => (
            <Outcome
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
  );
};

export default Outcomes;
