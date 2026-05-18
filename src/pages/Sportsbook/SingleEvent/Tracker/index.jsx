import React, { useEffect } from 'react';
import config from '@config/app.config';
import './liveMatchTracker.css';
import { useMediaQuery, useTheme } from '@mui/material';

const SportradarWidget = ({ matchId }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const scriptId = 'sportradar-widget-loader';
    const clientId = config.SPORTSBOOK.CLIENT_ID;

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = `https://widgets.sir.sportradar.com/${clientId}/widgetloader`;
      script.setAttribute('n', 'SIR');
      document.body.appendChild(script);

      script.onload = () => {
        if (window.SIR) {
          window.SIR(
            'addWidget',
            '.sr-widget-1',
            'match.lmtPlus',
            isMobile
              ? {
                  disablePitchOverlay: true,
                  disablePitchSpotlights: true,
                  layout: 'single',
                  scoreboard: 'extended',
                  momentum: 'extended',
                  goalBannerCustomBgColor: '#021B44',
                  scoreboardLargeJerseys: true,
                  collapseTo: 'momentum',
                  matchId: matchId.substring(9),
                  // detailedScoreboard: 'enable',
                  // tabsPosition: 'enable',
                }
              : {
                  disablePitchOverlay: true,
                  disablePitchSpotlights: true,
                  layout: 'topdown',
                  scoreboard: 'extended',
                  momentum: 'extended',
                  goalBannerCustomBgColor: '#021B44',
                  matchId: matchId.substring(9),
                  // detailedScoreboard: 'enable',
                  // tabsPosition: 'enable',
                }
          );
        }
      };

      // Initialize SIR global if not already defined
      if (!window.SIR) {
        const SIR = function SIR() {
          // eslint-disable-next-line prefer-rest-params
          (window.SIR.q = window.SIR.q || []).push(arguments);
        };
        SIR.l = 1 * new Date();
        SIR.o = {
          theme: false,
          language: 'en',
        };
        window.SIR = SIR;
      }
    } else if (window.SIR) {
      // Script already loaded, directly add the widget
      window.SIR(
        'addWidget',
        '.sr-widget',
        'match.lmtPlus',
        isMobile
          ? {
              disablePitchOverlay: true,
              disablePitchSpotlights: true,
              layout: 'single',
              scoreboard: 'extended',
              momentum: 'extended',
              goalBannerCustomBgColor: '#021B44',
              scoreboardLargeJerseys: true,
              collapseTo: 'momentum',
              matchId: matchId.substring(9),
              // detailedScoreboard: 'enable',
              // tabsPosition: 'enable',
            }
          : {
              disablePitchOverlay: true,
              disablePitchSpotlights: true,
              layout: 'topdown',
              scoreboard: 'extended',
              momentum: 'extended',
              goalBannerCustomBgColor: '#021B44',
              matchId: matchId.substring(9),
              // detailedScoreboard: 'enable',
              // tabsPosition: 'enable',
            }
      );
    }
  }, [matchId, isMobile]);

  return (
    <div className="widgets">
      <div>
        <div className="sr-widget sr-widget-1" />
      </div>
    </div>
  );
};

export default SportradarWidget;
