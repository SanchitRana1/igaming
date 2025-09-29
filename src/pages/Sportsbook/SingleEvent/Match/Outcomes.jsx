import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import i18next from 'i18next';
import Outcome from './Outcome';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { getTypeEn } from '../../../../helpers/sportsBookHelper';
import CustomRangeSlider from '../../../../components/Common_UI/CustomRangeSlider/CustomRangeSlider';
import { OddsButtonWrapper } from '../../../../style';

const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

const Outcomes = ({
  outcomes,
  is2Column,
  market,
  marketName,
  betStatus,
  isLive,
  isMarketActive,
  providerMatchId,
  gridView,
}) => {
  // Flatten the nested array to simplify layout
  const { teams } = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const teamName = teams || [];

  const [value, setValue] = useState(30);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const uniqueNames = [
    ...new Set(
      market.outcome.map((item) => {
        let outcomeName = getTypeEn(item?.type) || '';

        const firstWord = outcomeName.split(' ')[0];
        const competitor1 = teamName?.[0]?.team?.teamName?.[i18next.language] || firstWord;
        const competitor2 = teamName?.[1]?.team?.teamName?.[i18next.language] || firstWord;

        outcomeName = outcomeName.replaceAll('{$competitor1}', competitor1);
        outcomeName = outcomeName.replaceAll('{$competitor2}', competitor2);

        return outcomeName;
      })
    ),
  ];
  const removeTotal = uniqueNames.map((item) => item.replace(/\s*\{total\}/g, ''));
  const outcomeName = removeTotal.sort((a, b) => a.startsWith('under') - b.startsWith('under'));
  const flatOutcomes = outcomes?.flat() || [];
  return (
    <OddsButtonWrapper className="odds-button-wrapper">
      <Box className={`odds-btn-grid-box ${is2Column ? 'column-2' : 'column-3'}`}>
        {gridView &&
          outcomeName.length > 0 &&
          outcomeName.map((name, idx) => (
            <React.Fragment key={idx}>
              <Typography variant="h3" sx={{ fontSize: '0.875rem', fontWeight: '400', textAlign: 'center' }}>
                {name.charAt(0).toUpperCase() + name.slice(1)}
              </Typography>
            </React.Fragment>
          ))}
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
                  gridView={gridView}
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
                gridView={gridView}
              />
            ))}

        <Box className="slider-box">
          <Typography component="label" className="slider-label">
            Select Range:
          </Typography>
          <CustomRangeSlider value={value} onChange={handleChange} min={0} max={4} step={1} showStepsNumbers />
        </Box>
      </Box>
    </OddsButtonWrapper>
  );
};

export default Outcomes;
