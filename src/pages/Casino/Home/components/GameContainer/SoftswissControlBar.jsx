import React from 'react';
import { Box, Typography } from '@mui/material';
import FullscreenIcon from '@assets/icons/Fullscreen';
import HeartFillIcon from '@assets/icons/Heart-Fill';
import HeartStrokeIcon from '@assets/icons/Heart-Stroke';
import SoftswissControlBarWrapper from './SoftswissControlBar.style';

const SoftswissControlBar = ({
  t,
  isFavouriteGame,
  onFavouriteToggle,
  addToFavGamesLoading,
  onModeToggle,
  isDemoMode,
  demoProvider,
  onFullscreen,
  hasGame,
  modeToggleDisabled = false,
}) => (
  <SoftswissControlBarWrapper className="softswiss-control-bar">
    <Box className="control-actions">
      <button
        type="button"
        className="control-btn"
        onClick={(event) => {
          event.stopPropagation();
          onFullscreen();
        }}
      >
        <FullscreenIcon />
      </button>

      {hasGame && (
        <button
          type="button"
          className={`control-btn favourite-btn ${isFavouriteGame ? 'is-favourite' : ''}`}
          onClick={(event) => {
            event.stopPropagation();
            onFavouriteToggle();
          }}
          disabled={addToFavGamesLoading}
        >
          {isFavouriteGame ? <HeartFillIcon /> : <HeartStrokeIcon />}
        </button>
      )}
    </Box>

    <Box className="brand-logo" aria-hidden="true">
      <Box
        component="img"
        src="/assets/images/stock-images/brand-logo-white-fifa.webp"
        alt="Betski logo"
        loading="lazy"
      />
    </Box>

    <Box className="control-toggle">
      <Typography component="span" className="mode-label">
        {t('gameMode', { defaultValue: 'Game Mode' })}
      </Typography>
      <Box className="toggle-group" role="group" aria-label={t('gameMode', { defaultValue: 'Game Mode' })}>
        <button
          type="button"
          className={`toggle-btn ${!isDemoMode ? 'active' : ''} ${modeToggleDisabled ? 'disabled' : ''}`}
          onClick={() => onModeToggle('real')}
          disabled={modeToggleDisabled}
        >
          {t('real')}
        </button>
        <button
          type="button"
          className={`toggle-btn ${isDemoMode ? 'active' : ''} ${!demoProvider ? 'disabled' : ''} ${modeToggleDisabled ? 'disabled' : ''}`}
          onClick={() => onModeToggle('demo')}
          disabled={!demoProvider || modeToggleDisabled}
        >
          {t('demo')}
        </button>
      </Box>
    </Box>
  </SoftswissControlBarWrapper>
);

export default SoftswissControlBar;
