import React from 'react';
import { Box, Typography } from '@mui/material';
import Outcome from './Outcome';

const ThresholdOutcomeSelector = ({
  isMobile,
  thresholdCount,
  selectedThresholdItem,
  canDecrementThreshold,
  canIncrementThreshold,
  onDecrement,
  onIncrement,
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
  hasWinningMargin,
  isSameGameMulti,
  sameGameSelections,
  onSameGameToggle,
  isCbOddsLoading,
  availableSelectionMap,
}) => {
  if (!selectedThresholdItem) return null;
  const showThresholdStepper = thresholdCount > 1;

  return (
    <Box className={`threshold-compact-row ${isMobile ? 'mobile' : ''}`}>
      <Box className="threshold-control-box">
        {showThresholdStepper && (
          <Box
            component="button"
            type="button"
            className="threshold-step-btn"
            disabled={!canDecrementThreshold}
            onClick={onDecrement}
          >
            -
          </Box>
        )}

        <Typography variant="subtitle2" className="threshold-value-text">
          {selectedThresholdItem.thresholdLabel}
        </Typography>

        {showThresholdStepper && (
          <Box
            component="button"
            type="button"
            className="threshold-step-btn"
            disabled={!canIncrementThreshold}
            onClick={onIncrement}
          >
            +
          </Box>
        )}
      </Box>

      <Box className="threshold-odds-box">
        <Outcome
          key={selectedThresholdItem.outcome?.id || selectedThresholdItem.outcome?.outcomeId}
          outcome={selectedThresholdItem.outcome}
          is2Column={is2Column}
          market={market}
          marketName={marketName}
          rawMarketName={rawMarketName}
          matches={matches}
          betStatus={betStatus}
          isLive={isLive}
          isMarketActive={isMarketActive}
          outcomeslength={1}
          providerMatchId={providerMatchId}
          gridView={gridView}
          hasWinningMargin={hasWinningMargin}
          isSameGameMulti={isSameGameMulti}
          sameGameSelections={sameGameSelections}
          onSameGameToggle={onSameGameToggle}
          isCbOddsLoading={isCbOddsLoading}
          availableSelectionMap={availableSelectionMap}
          customLabel={selectedThresholdItem.playerLabel}
        />
      </Box>
    </Box>
  );
};

export default ThresholdOutcomeSelector;
