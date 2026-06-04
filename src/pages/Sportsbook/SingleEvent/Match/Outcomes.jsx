import React, { useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import Outcome from './Outcome';
import ThresholdOutcomeSelector from './ThresholdOutcomeSelector';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { buildOutcomeName, getTypeEn } from '../../../../helpers/sportsBookHelper';
import CustomRangeSlider from '../../../../components/Common_UI/CustomRangeSlider/CustomRangeSlider';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import { OddsButtonWrapper } from '../../../../style';
import { hasScoreMarkets, hasSelectMarkets } from '../../shared/sportsConfig';

const LockStatus = import.meta.env.VITE_APP_LOCK_STATUS === 'true';

const Outcomes = ({
  outcomes,
  is2Column,
  market,
  marketName,
  rawMarketName,
  matches,
  betStatus,
  isLive,
  isMarketActive,
  providerMatchId,
  gridView,
  sliderView,
  selectView,
  hasScore,
  hasTotal,
  hasSelect,
  isSameGameMulti,
  sameGameSelections,
  onSameGameToggle,
  isCbOddsLoading,
  availableSelectionMap,
  hasWinningMargin,
  isPlayerProp,
  isOutright: isOutrightOverride,
}) => {
  const singleEvent = useSelector((state) => state?.sportsbook?.singleEvent?.singleEvent);
  const matchDetails = matches || singleEvent;
  const teams = matchDetails?.teams || [];
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const urlParams = new URLSearchParams(window.location.search);
  const fromTab = urlParams.get('fromTab');
  const isOutright =
    typeof isOutrightOverride === 'boolean'
      ? isOutrightOverride
      : matchDetails?.isMatch === false || String(fromTab) === '2';
  const flatOutcomes = outcomes?.flat() || [];
  const homeTeamName = teams.find((team) => team.type === 'home');
  const awayTeamName = teams.find((team) => team.type === 'away');
  // Replace placeholders in outcome names
  const flatOutcomesWithNames = flatOutcomes.map((outcome) => {
    let outcomeName = outcome?.marketOutcome?.outcomeName?.en || '';
    const firstWord = outcomeName.split(' ')[0];

    const competitor1 =
      homeTeamName?.team?.teamName?.[i18next.language] || homeTeamName?.team?.teamName?.en || firstWord;

    const competitor2 =
      awayTeamName?.team?.teamName?.[i18next.language] || awayTeamName?.team?.teamName?.en || firstWord;

    outcomeName = outcomeName.replaceAll('{$competitor1}', competitor1);
    outcomeName = outcomeName.replaceAll('{$competitor2}', competitor2);

    // Replace "Home" and "Away" keywords with actual team names
    outcomeName = outcomeName.replace(/\bHome\b/g, competitor1);
    outcomeName = outcomeName.replace(/\bAway\b/g, competitor2);

    // return {
    //   ...outcome,
    //   marketOutcome: {
    //     ...outcome.marketOutcome,
    //     outcomeName: {
    //       ...outcome.marketOutcome.outcomeName,
    //       en: outcomeName,
    //     },
    //   },
    // };
    // eslint-disable-next-line no-debugger
    return {
      ...outcome,
      marketOutcome: {
        ...outcome?.marketOutcome,
        outcomeName: buildOutcomeName(outcome, outcomeName), // getting market outcome names for odds
      },
    };
  });
  const uniqueNames = [
    ...new Set(
      market?.outcome?.map((item) => {
        const name = item?.marketOutcome?.outcomeName?.en || getTypeEn(item?.type) || '';
        const c1 =
          homeTeamName?.team?.teamName?.[i18next.language] || homeTeamName?.team?.teamName?.en || name.split(' ')[0];
        const c2 =
          awayTeamName?.team?.teamName?.[i18next.language] || awayTeamName?.team?.teamName?.en || name.split(' ')[0];
        let formattedName = name.replaceAll('{$competitor1}', c1).replaceAll('{$competitor2}', c2);
        // Replace "Home" and "Away" keywords with actual team names
        formattedName = formattedName.replace(/\bHome\b/g, c1);
        formattedName = formattedName.replace(/\bAway\b/g, c2);
        return formattedName;
      })
    ),
  ].sort((a, b) => {
    const c1 = homeTeamName?.team?.teamName?.[i18next.language] || homeTeamName?.team?.teamName?.en;
    const c2 = awayTeamName?.team?.teamName?.[i18next.language] || awayTeamName?.team?.teamName?.en;
    return a.includes(c1) ? -1 : b.includes(c1) ? 1 : a.includes(c2) ? 1 : b.includes(c2) ? -1 : 0;
  });

  const removeTotal = uniqueNames.map((item) => item.replace(/\s*\(?\{\s*[-+]?\s*(?:hcp|total)\s*\}\)?/gi, ''));
  const outcomeNames = is2Column
    ? removeTotal.sort((a, b) => a.startsWith('under') - b.startsWith('under'))
    : removeTotal;

  // ✅ Slider: Extract scores like "1:0", "2:1"
  const scoreOutcomes = flatOutcomesWithNames
    .map((outcome) => outcome?.marketOutcome?.outcomeName?.en)
    .filter((name) => /^\d+:\d+$/.test(name));

  const allScores = scoreOutcomes.map((name) => name.split(':').map(Number)).flat();
  const minScore = allScores.length ? Math.min(...allScores) : 0;
  const maxScore = allScores.length ? Math.max(...allScores) : 5;

  const [homeScore, setHomeScore] = useState(minScore);
  const [awayScore, setAwayScore] = useState(minScore);

  const handleHomeChange = (event, newValue) => setHomeScore(newValue);
  const handleAwayChange = (event, newValue) => setAwayScore(newValue);

  const sliderMatch = `${homeScore}:${awayScore}`;

  // const selectOutcomes = flatOutcomesWithNames
  //   .map((outcome) => outcome?.marketOutcome?.outcomeName?.en)
  //   .filter((name) => name && name.includes('/'));

  //   console.log("flatOutcomesWithNames",flatOutcomesWithNames[0])

  // const homeOptions = [...new Set(selectOutcomes.map((val) => val.split('/')[0]))].map((val) => ({
  //   value: val,
  //   label: val,
  // }));

  // const awayOptions = [...new Set(selectOutcomes.map((val) => val.split('/')[1]))].map((val) => ({
  //   value: val,
  //   label: val,
  // }));
  // Include both formats: "0:1 0:1" or "0:1/0:1"
  // ✅ Detect separator automatically from first outcome name
  const firstOutcomeName = flatOutcomesWithNames[0]?.marketOutcome?.outcomeName?.en || '';
  const separator = firstOutcomeName.includes('/') ? '/' : ' ';

  // ✅ Extract all names that match the format
  const selectOutcomes =
    marketName === 'Halftime/fulltime' || rawMarketName?.en === 'Halftime/fulltime'
      ? flatOutcomesWithNames
          .map((outcome) => outcome?.marketOutcome?.outcomeName?.en)
          .filter((name) => name && name.includes('/'))
      : flatOutcomesWithNames
          .map((outcome) => outcome?.marketOutcome?.outcomeName?.en)
          .filter((name) => name && name.includes(separator));

  // ✅ Team names (localized fallback)
  const homeTeam = homeTeamName?.team?.teamName?.[i18next.language] || homeTeamName?.team?.teamName?.en || 'Home';
  const awayTeam = awayTeamName?.team?.teamName?.[i18next.language] || awayTeamName?.team?.teamName?.en || 'Away';
  // options for select
  const transformedOptions = selectOutcomes.map((val) => {
    // special case for draw 4+
    if (val === '4+ 4+') {
      return { value: val, label: 'Draw 4+' };
    }
    // detect separator automatically
    const sep = val.includes('/') ? '/' : ' ';
    const [first] = val.split(sep);
    // parse home/away numbers, treat "4+" as 4 for comparison
    const parseNum = (str) => (str === '4+' ? 4 : Number(str));
    const [hNum, aNum] = first.split(':').map(parseNum);

    let label = '';
    if (hNum > aNum) label = `${homeTeam} ${first}`;
    else if (hNum < aNum) label = `${awayTeam} ${first}`;
    else label = `Draw ${first}`;

    return { value: first, label };
  });

  // remove duplicates
  const seen = new Set();
  const options = transformedOptions.filter((opt) => {
    if (seen.has(opt.label)) return false;
    seen.add(opt.label);
    return true;
  });

  // home options for select dropdown
  const homeOptions =
    marketName === 'Halftime/fulltime' || rawMarketName.en === 'Halftime/fulltime'
      ? [...new Set(selectOutcomes.map((val) => val.split('/')[0]))].map((val) => ({
          value: val,
          label: (
            <Box component="span" sx={{ fontWeight: 600 }}>
              {val}
            </Box>
          ),
        }))
      : options;

  // away options for select dropdown
  const awayOptions =
    marketName === 'Halftime/fulltime' || rawMarketName.en === 'Halftime/fulltime'
      ? [...new Set(selectOutcomes.map((val) => val.split('/')[1]))].map((val) => ({
          value: val,
          label: (
            <Box component="span" sx={{ fontWeight: 600 }}>
              {val}
            </Box>
          ),
        }))
      : options;

  // After defining homeOptions and awayOptions
  const [homeSelect, setHomeSelect] = useState(homeOptions[0]?.value || '');
  const [awaySelect, setAwaySelect] = useState(awayOptions[0]?.value || '');

  const handleHomeSelect = (e) => setHomeSelect(e.target.value);
  const handleAwaySelect = (e) => setAwaySelect(e.target.value);

  // select value for home and away dropdowns
  const selectMatch =
    homeSelect && awaySelect
      ? marketName === 'Halftime/fulltime' || rawMarketName.en === 'Halftime/fulltime'
        ? `${homeSelect}/${awaySelect}` // space-separated for Halftime/Fulltime
        : `${homeSelect} ${awaySelect}` // slash-separated for other markets
      : '';

  const otherOutcome = flatOutcomesWithNames.find(
    (outcome) => (outcome?.marketOutcome?.outcomeName?.en || '').trim().toLowerCase() === 'other'
  );
  const isSliderMatchAvailable = scoreOutcomes.includes(sliderMatch);
  const isSelectMatchAvailable = selectOutcomes.includes(selectMatch);

  // ✅ Filtering outcomes: Slider and Dropdown use separate variables
  const filteredOutcomes =
    [...hasSelectMarkets, ...hasScoreMarkets].includes(rawMarketName.en || marketName) &&
    ((hasSelect && selectView && selectMatch) || (hasScore && sliderView && sliderMatch))
      ? flatOutcomesWithNames.filter(
          (outcome) =>
            (sliderView &&
              isSliderMatchAvailable &&
              scoreOutcomes.includes(outcome?.marketOutcome?.outcomeName?.en) &&
              outcome?.marketOutcome?.outcomeName?.en === sliderMatch) ||
            (selectView &&
              isSelectMatchAvailable &&
              selectOutcomes.includes(outcome?.marketOutcome?.outcomeName?.en) &&
              outcome?.marketOutcome?.outcomeName?.en === selectMatch)
        )
      : flatOutcomesWithNames;

  const fallbackToOther =
    otherOutcome &&
    ((hasScore && sliderView && sliderMatch && !isSliderMatchAvailable) ||
      (hasSelect && selectView && selectMatch && !isSelectMatchAvailable));

  const resolvedOutcomes = fallbackToOther ? [otherOutcome] : filteredOutcomes;

  const winningMarginOutcomes = React.useMemo(() => {
    if (!hasWinningMargin || !gridView) return filteredOutcomes;
    const homeGroup = [];
    const awayGroup = [];
    const drawGroup = [];

    filteredOutcomes.forEach((outcome) => {
      const typeEn = getTypeEn(outcome?.type) || '';
      const lower = typeEn.toLowerCase();

      if (lower === 'draw' || lower.includes('draw')) {
        drawGroup.push(outcome);
      } else if (homeTeam && typeEn.includes(homeTeam)) {
        homeGroup.push(outcome);
      } else if (awayTeam && typeEn.includes(awayTeam)) {
        awayGroup.push(outcome);
      } else {
        const byMatch = typeEn.match(/^(.+?)\s+by\s+/i);
        if (byMatch) {
          const teamBefore = byMatch[1].trim();
          if (teamBefore === homeTeam) homeGroup.push(outcome);
          else awayGroup.push(outcome);
        } else {
          homeGroup.push(outcome);
        }
      }
    });
    const maxRows = Math.max(homeGroup.length, awayGroup.length, drawGroup.length);
    const sorted = [];
    for (let i = 0; i < maxRows; i += 1) {
      if (homeGroup[i]) sorted.push(homeGroup[i]);
      else sorted.push(null);
      if (awayGroup[i]) sorted.push(awayGroup[i]);
      else sorted.push(null);
      if (drawGroup[i]) sorted.push(drawGroup[i]);
      else sorted.push(null);
    }
    return sorted;
  }, [filteredOutcomes, hasWinningMargin, gridView, homeTeam, awayTeam]);

  const displayOutcomes = hasWinningMargin && gridView ? winningMarginOutcomes : resolvedOutcomes;

  const visibleOutcomes = React.useMemo(
    () =>
      // TEMP: Disable active-only filtering for outrights to test performance impact.
      // if (!isOutright) return displayOutcomes;
      // const source = Array.isArray(displayOutcomes) ? displayOutcomes : [];
      // return source.filter((outcome) => {
      //   if (!outcome) return false;
      //   const isOutcomeActive = outcome.active === true || outcome.active === 1 || outcome.active === '1';
      //   return isOutcomeActive;
      // });
      displayOutcomes,
    [displayOutcomes, isOutright]
  );

  const thresholdOutcomeData = React.useMemo(() => {
    if (!isPlayerProp) return null;

    const parsedOutcomes = (visibleOutcomes || [])
      .filter(Boolean)
      .map((outcome) => {
        const rawLabel = getTypeEn(outcome?.type) || outcome?.marketOutcome?.outcomeName?.en || '';
        const match = rawLabel.match(/^(.+?)\s+(\d+)\+$/);
        if (!match) return null;

        return {
          outcome,
          playerLabel: match[1].trim(),
          threshold: Number(match[2]),
          thresholdLabel: `${match[2]}+`,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.threshold - b.threshold);

    if (parsedOutcomes.length < 1) return null;
    const playerSet = new Set(parsedOutcomes.map((item) => item.playerLabel));
    if (playerSet.size !== 1) return null;

    return parsedOutcomes;
  }, [visibleOutcomes, isPlayerProp]);

  const [selectedThresholdIndex, setSelectedThresholdIndex] = useState(0);

  React.useEffect(() => {
    setSelectedThresholdIndex(0);
  }, [market?.matchMarketId, thresholdOutcomeData?.length]);

  const clampedThresholdIndex = thresholdOutcomeData
    ? Math.min(selectedThresholdIndex, Math.max(thresholdOutcomeData.length - 1, 0))
    : 0;
  const selectedThresholdItem = thresholdOutcomeData?.[clampedThresholdIndex] || null;
  const canDecrementThreshold = Boolean(thresholdOutcomeData) && clampedThresholdIndex > 0;
  const canIncrementThreshold =
    Boolean(thresholdOutcomeData) && clampedThresholdIndex < thresholdOutcomeData.length - 1;

  return (
    <OddsButtonWrapper className="odds-button-wrapper">
      <Box
        className={`odds-btn-grid-box ${is2Column ? 'column-2' : 'column-3'}`}
        style={isMobile && !gridView && !isPlayerProp ? { display: 'block' } : null}
      >
        {/* Grid headers */}
        {gridView &&
          hasTotal &&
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

        {gridView && hasWinningMargin && (
          <>
            <Typography variant="h3" sx={{ fontSize: '0.875rem', fontWeight: '400', textAlign: 'center' }}>
              {homeTeam || 'Team 1'}
            </Typography>
            <Typography variant="h3" sx={{ fontSize: '0.875rem', fontWeight: '400', textAlign: 'center' }}>
              {awayTeam || 'Team 2'}
            </Typography>
            <Typography variant="h3" sx={{ fontSize: '0.875rem', fontWeight: '400', textAlign: 'center' }}>
              {t('draw') || 'Draw'}
            </Typography>
          </>
        )}

        {/* Slider for Correct Score */}
        {sliderView && hasScore && (
          <>
            <Box className="slider-box">
              <Typography component="label" className="slider-label">
                {/* {teamName?.[0]?.team?.teamName?.[i18next.language]} */}
                {homeTeamName?.team?.teamName?.[i18next.language] || homeTeamName?.team?.teamName?.en}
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
                {/* {teamName?.[1]?.team?.teamName?.[i18next.language]} */}
                {awayTeamName?.team?.teamName?.[i18next.language] || awayTeamName?.team?.teamName?.en}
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

        {/* Dropdowns for Halftime/Fulltime Correct Score */}
        {selectView && hasSelect && (
          <>
            {/* <Box className="select-box" > */}
            {/* <Typography component="label" className="slider-label">
                Home
              </Typography> */}
            <CustomTextField
              inputType="selectField"
              id="home-score-dropdown"
              placeholder="Select Home Score"
              value={homeSelect}
              className="locked-market-btn odds-btn"
              onChange={handleHomeSelect}
              options={homeOptions}
            />
            {/* </Box> */}

            {/* <Box className="select-box" > */}
            {/* <Typography component="label" className="slider-label">
                Away
              </Typography> */}
            <CustomTextField
              inputType="selectField"
              id="away-score-dropdown"
              placeholder="Select Away Score"
              className="locked-market-btn odds-btn"
              value={awaySelect}
              onChange={handleAwaySelect}
              options={awayOptions}
            />
            {/* </Box> */}
          </>
        )}

        {/* Compact threshold selector view for player props like "3+", "4+", "5+" */}
        {thresholdOutcomeData && selectedThresholdItem ? (
          <ThresholdOutcomeSelector
            isMobile={isMobile}
            thresholdCount={thresholdOutcomeData.length}
            selectedThresholdItem={selectedThresholdItem}
            canDecrementThreshold={canDecrementThreshold}
            canIncrementThreshold={canIncrementThreshold}
            onDecrement={() => canDecrementThreshold && setSelectedThresholdIndex((prev) => Math.max(prev - 1, 0))}
            onIncrement={() =>
              canIncrementThreshold &&
              setSelectedThresholdIndex((prev) => Math.min(prev + 1, thresholdOutcomeData.length - 1))
            }
            is2Column={is2Column}
            market={market}
            marketName={marketName}
            rawMarketName={rawMarketName}
            matches={matches}
            betStatus={betStatus}
            isLive={isLive}
            isMarketActive={isMarketActive}
            providerMatchId={providerMatchId}
            gridView={gridView}
            hasWinningMargin={hasWinningMargin}
            isSameGameMulti={isSameGameMulti}
            sameGameSelections={sameGameSelections}
            onSameGameToggle={onSameGameToggle}
            isCbOddsLoading={isCbOddsLoading}
            availableSelectionMap={availableSelectionMap}
          />
        ) : LockStatus ? (
          visibleOutcomes.length > 0 ? (
            visibleOutcomes.map((outcome, idx) =>
              outcome ? (
                <Outcome
                  key={outcome?.id || outcome?.outcomeId}
                  outcome={outcome}
                  is2Column={is2Column}
                  market={market}
                  marketName={marketName}
                  rawMarketName={rawMarketName}
                  matches={matches}
                  betStatus={betStatus}
                  isLive={isLive}
                  isMarketActive={isMarketActive}
                  outcomeslength={visibleOutcomes.length}
                  providerMatchId={providerMatchId}
                  gridView={gridView}
                  hasWinningMargin={hasWinningMargin}
                  isSameGameMulti={isSameGameMulti}
                  sameGameSelections={sameGameSelections}
                  onSameGameToggle={onSameGameToggle}
                  isCbOddsLoading={isCbOddsLoading}
                  availableSelectionMap={availableSelectionMap}
                  match={matchDetails}
                  isOutright={isOutright}
                />
              ) : (
                <Box key={`empty-${idx}`} />
              )
            )
          ) : isOutright ? null : (
            Array.from({ length: 2 }).map((_, i) => (
              <CustomButton key={i} buttonType="quaternary" disabled fullWidth className="locked-market-btn odds-btn">
                {t('suspended')}
              </CustomButton>
            ))
          )
        ) : visibleOutcomes.length > 0 ? (
          visibleOutcomes.map((outcome, idx) =>
            outcome ? (
              <Outcome
                key={outcome?.id || outcome?.outcomeId}
                outcome={outcome}
                is2Column={is2Column}
                market={market}
                marketName={marketName}
                rawMarketName={rawMarketName}
                matches={matches}
                betStatus={betStatus}
                isLive={isLive}
                isMarketActive={isMarketActive}
                outcomeslength={visibleOutcomes.length}
                providerMatchId={providerMatchId}
                gridView={gridView}
                hasWinningMargin={hasWinningMargin}
                isSameGameMulti={isSameGameMulti}
                sameGameSelections={sameGameSelections}
                onSameGameToggle={onSameGameToggle}
                isCbOddsLoading={isCbOddsLoading}
                availableSelectionMap={availableSelectionMap}
                match={matchDetails}
                isOutright={isOutright}
              />
            ) : (
              <Box key={`empty-${idx}`} />
            )
          )
        ) : isOutright ? null : (
          Array.from({ length: 2 }).map((_, i) => (
            <CustomButton key={i} buttonType="quaternary" disabled fullWidth className="locked-market-btn odds-btn">
              {t('suspended')}
            </CustomButton>
          ))
        )}
      </Box>
    </OddsButtonWrapper>
  );
};

export default Outcomes;
