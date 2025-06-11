import React, { useEffect } from 'react';

const SportradarWidget = ({ matchId }) => {
  console.log('', matchId.substring(9));

  useEffect(() => {
    const scriptId = 'sportradar-widget-loader';

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = 'https://widgets.sir.sportradar.com/sportradar/widgetloader';
      script.setAttribute('n', 'SIR');

      script.onload = () => {
        if (window.SIR) {
          window.SIR('addWidget', '#sr-widget', 'match.lmtPlus', {
            matchId: matchId.substring(9),
            layout: 'topdown',
            scoreboard: 'enable',
            detailedScoreboard: 'enable',
            tabsPosition: 'enable',
          });
        }
      };

      document.body.appendChild(script);

      // Initialize SIR global if not already defined
      if (!window.SIR) {
        const SIR = function () {
          // eslint-disable-next-line prefer-rest-params
          (window.SIR.q = window.SIR.q || []).push(arguments);
        };
        SIR.l = 1 * new Date();
        SIR.o = {
          language: 'en',
        };
        window.SIR = SIR;
      }
    } else if (window.SIR) {
      // Script already loaded, directly add the widget
      window.SIR('addWidget', '#sr-widget', 'match.lmtPlus', {
        matchId,
        layout: 'topdown',
        scoreboard: 'disable',
        detailedScoreboard: 'disable',
        tabsPosition: 'disable',
      });
    }
  }, [matchId]);

  return <div id="sr-widget" />;
};

export default SportradarWidget;
