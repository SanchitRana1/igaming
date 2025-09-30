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
  sliderView,
}) => {
  const { teams } = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const teamName = teams || [];

  const flatOutcomes = outcomes?.flat() || [];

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
  const outcomeNames = removeTotal.sort((a, b) => a.startsWith('under') - b.startsWith('under'));

  const scoreOutcomes = flatOutcomes
    .map((outcome) => outcome?.marketOutcome?.outcomeName?.en)
    .filter((name) => /^\d+:\d+$/.test(name)); // only "x:y" format

  const allScores = scoreOutcomes.map((name) => name.split(':').map(Number)).flat();
  const minScore = allScores.length ? Math.min(...allScores) : 0;
  const maxScore = allScores.length ? Math.max(...allScores) : 5;

  const [homeScore, setHomeScore] = useState(minScore);
  const [awayScore, setAwayScore] = useState(minScore);

  const handleHomeChange = (event, newValue) => setHomeScore(newValue);
  const handleAwayChange = (event, newValue) => setAwayScore(newValue);

  const sliderMatch = `${homeScore}:${awayScore}`;
  const filteredOutcomes =
    marketName === 'Correct score' && sliderView
      ? flatOutcomes.filter((outcome) => outcome?.marketOutcome?.outcomeName?.en === sliderMatch)
      : flatOutcomes;

  return (
    <OddsButtonWrapper className="odds-button-wrapper">
      <Box className={`odds-btn-grid-box ${is2Column ? 'column-2' : 'column-3'}`}>
        {gridView &&
          outcomeNames.length > 0 &&
          outcomeNames.map((name, idx) => (
            <Typography key={idx} variant="h3" sx={{ fontSize: '0.875rem', fontWeight: '400', textAlign: 'center' }}>
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </Typography>
          ))}

        {LockStatus
          ? filteredOutcomes.length
            ? filteredOutcomes.map((outcome) => (
                <Outcome
                  key={outcome?.id || outcome?.outcomeId}
                  outcome={outcome}
                  is2Column={is2Column}
                  market={market}
                  marketName={marketName}
                  betStatus={betStatus}
                  isLive={isLive}
                  isMarketActive={isMarketActive}
                  outcomeslength={filteredOutcomes.length}
                  providerMatchId={providerMatchId}
                  gridView={gridView}
                />
              ))
            : Array.from({ length: 2 }).map((_, i) => (
                <CustomButton key={i} buttonType="quaternary" disabled fullWidth className="locked-market-btn odds-btn">
                  Suspended
                </CustomButton>
              ))
          : filteredOutcomes.map((outcome) => (
              <Outcome
                key={outcome?.id || outcome?.outcomeId}
                outcome={outcome}
                is2Column={is2Column}
                market={market}
                marketName={marketName}
                betStatus={betStatus}
                isLive={isLive}
                isMarketActive={isMarketActive}
                outcomeslength={filteredOutcomes.length}
                providerMatchId={providerMatchId}
                gridView={gridView}
              />
            ))}

        {marketName === 'Correct score' && sliderView && (
          <Box className="slider-box" sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
            {/* Home Slider */}
            <Box sx={{ flex: 1 }}>
              <Typography component="label" className="slider-label">
                Home
              </Typography>
              <CustomRangeSlider
                value={homeScore}
                onChange={handleHomeChange}
                min={minScore}
                max={maxScore}
                step={1}
                showStepsNumbers
              />
            </Box>

            {/* Away Slider */}
            <Box sx={{ flex: 1 }}>
              <Typography component="label" className="slider-label">
                Away
              </Typography>
              <CustomRangeSlider
                value={awayScore}
                onChange={handleAwayChange}
                min={minScore}
                max={maxScore}
                step={1}
                showStepsNumbers
              />
            </Box>
          </Box>
        )}
      </Box>
    </OddsButtonWrapper>
  );
};

export default Outcomes;
