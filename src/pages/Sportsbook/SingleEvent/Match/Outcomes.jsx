import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import Outcome from './Outcome';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { getTypeEn } from '../../../../helpers/sportsBookHelper';
import CustomRangeSlider from '../../../../components/Common_UI/CustomRangeSlider/CustomRangeSlider';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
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
  selectView,
}) => {
  const { teams } = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const teamName = teams || [];
  const { t } = useTranslation();
  const flatOutcomes = outcomes?.flat() || [];

  const uniqueNames = [
    ...new Set(
      market.outcome.map((item) => {
        let outcomeName = getTypeEn(item?.type) || '';
        const firstWord = outcomeName.split(' ')[0];
        const competitor1 =
          teamName?.[0]?.team?.teamName?.[i18next.language] || teamName?.[0]?.team?.teamName?.en || firstWord;
        const competitor2 =
          teamName?.[1]?.team?.teamName?.[i18next.language] || teamName?.[1]?.team?.teamName?.en || firstWord;
        outcomeName = outcomeName.replaceAll('{$competitor1}', competitor1);
        outcomeName = outcomeName.replaceAll('{$competitor2}', competitor2);
        return outcomeName;
      })
    ),
  ];

  const removeTotal = uniqueNames.map((item) => item.replace(/\s*\{total\}/g, ''));
  const outcomeNames = removeTotal.sort((a, b) => a.startsWith('under') - b.startsWith('under'));

  // Extract scores like "1:0", "2:1"
  const scoreOutcomes = flatOutcomes
    .map((outcome) => outcome?.marketOutcome?.outcomeName?.en)
    .filter((name) => /^\d+:\d+$/.test(name));

  const allScores = scoreOutcomes.map((name) => name.split(':').map(Number)).flat();
  const minScore = allScores.length ? Math.min(...allScores) : 0;
  const maxScore = allScores.length ? Math.max(...allScores) : 5;

  // Slider state
  const [homeScore, setHomeScore] = useState(minScore);
  const [awayScore, setAwayScore] = useState(minScore);

  // Dropdown state
  const [homeSelect, setHomeSelect] = useState('');
  const [awaySelect, setAwaySelect] = useState('');

  const handleHomeChange = (event, newValue) => setHomeScore(newValue);
  const handleAwayChange = (event, newValue) => setAwayScore(newValue);

  const handleHomeSelect = (event) => setHomeSelect(event.target.value);
  const handleAwaySelect = (event) => setAwaySelect(event.target.value);

  const sliderMatch = `${homeScore}:${awayScore}`;

  const selectMatch = homeSelect && awaySelect ? `${homeSelect}:${awaySelect}` : '';

  const homeOptions = scoreOutcomes.map((info) => ({
    value: info,
    label: info.split(':')[0],
  }));

  const awayOptions = scoreOutcomes.map((info) => ({
    value: info,
    label: info.split(':')[1],
  }));

  const filteredOutcomes =
    ['Correct score', 'Halftime/fulltime correct score', 'Halftime/fulltime'].includes(marketName) &&
    ((sliderView && sliderMatch) || (selectView && selectMatch))
      ? flatOutcomes.filter(
          (outcome) => outcome?.marketOutcome?.outcomeName?.en === (sliderView ? sliderMatch : selectMatch)
        )
      : flatOutcomes;

  return (
    <OddsButtonWrapper className="odds-button-wrapper">
      <Box className={`odds-btn-grid-box ${is2Column ? 'column-2' : 'column-3'}`}>
        {/* Grid headers */}
        {gridView &&
          outcomeNames.length > 0 &&
          outcomeNames.map((name, idx) => (
            <Typography
              key={idx}
              variant="h3"
              sx={{
                fontSize: '0.875rem',
                fontWeight: '400',
                textAlign: 'center',
              }}
            >
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </Typography>
          ))}

        {/* Sliders for Correct Score */}
        {['Correct score'].includes(marketName) && sliderView && (
          <>
            <Box className="slider-box">
              <Typography component="label" className="slider-label">
                {teamName?.[0]?.team?.teamName?.[i18next.language]}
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

            <Box className="slider-box">
              <Typography component="label" className="slider-label">
                {teamName?.[1]?.team?.teamName?.[i18next.language]}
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
          </>
        )}

        {/* Two Dropdowns for Halftime/Fulltime Correct Score */}
        {['Halftime/fulltime correct score', 'Halftime/fulltime'].includes(marketName) && selectView && (
          <>
            <Box className="select-box" sx={{ mt: 2, width: '100%' }}>
              <Typography component="label" className="slider-label">
                Home
              </Typography>
              <CustomTextField
                inputType="selectField"
                id="home-score-dropdown"
                placeholder="Select Home Score"
                value={homeSelect}
                onChange={handleHomeSelect}
                options={homeOptions}
              />
            </Box>

            <Box className="select-box" sx={{ mt: 2, width: '100%' }}>
              <Typography component="label" className="slider-label">
                Away
              </Typography>
              <CustomTextField
                inputType="selectField"
                id="away-score-dropdown"
                placeholder="Select Away Score"
                value={awaySelect}
                onChange={handleAwaySelect}
                options={awayOptions}
              />
            </Box>
          </>
        )}

        {/* Main Outcomes rendering */}
        {LockStatus
          ? filteredOutcomes.length > 0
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
                  {t('suspended')}
                </CustomButton>
              ))
          : filteredOutcomes.length > 0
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
                  {t('suspended')}
                </CustomButton>
              ))}
      </Box>
    </OddsButtonWrapper>
  );
};

export default Outcomes;
