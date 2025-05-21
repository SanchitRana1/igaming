import { Box, styled } from '@mui/material';

const SportsbookMarketsOddsWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto`,

  '.sportsbook-markets-odds-section': {
    '.sportsbook-markets-odds-wrap': {
      '.sportsbook-markets-odds-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.MuiAccordion-root.accordion': {
          width: '100%',
          margin: theme.spacing(0),

          '.accordion-body': {
            padding: theme.spacing(0),
          },
        },

        '.sportsbook-markets-odds-container': {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          // flexDirection: 'column',
          gap: theme.spacing(0.5),
          padding: theme.spacing(1),

          '&.two-column': {
            gridTemplateColumns: 'repeat(2, 1fr)',
            flexDirection: 'column',
          },

          '.sportsbook-markets-odds-grid': {
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing(0.5),
            marginTop: 'auto',

            '.odds-btn-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'column',
              gap: theme.spacing(0.5),

              '.odds-labels-box': {
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                gap: theme.spacing(0.5),

                '.odds-label-text': {
                  width: '100%',
                  color: theme.palette.vistaBlue.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 500,
                  lineHeight: 1.4,
                  textAlign: 'center',
                },
              },

              '.base-btn': {
                display: 'flex',
                justifyContent: 'flex-start !important',
                alignItems: 'flex-start !important',
                flexDirection: 'column !important',
                padding: `${theme.spacing(0.5, 0.75)} !important`,

                span: {
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 500,

                  '&.odds-value-text': {
                    color: theme.palette.secondary.main,
                    fontWeight: 600,
                  },
                },

                '&.bet-place': {
                  backgroundColor: `${theme.palette.primary.main} !important`,
                },

                '&.all-market-btn, &.locked-market-btn': {
                  justifyContent: 'center !important',
                  alignItems: 'center !important',
                  flexDirection: 'row !important',
                },
              },
              '&.animation-green': {
                '&.MuiButton-root': {
                  width: '100%',
                  position: 'relative',
                  '&::before': {
                    content: "''",
                    right: '-3px',
                    top: '0',
                    width: '0',
                    height: '0',
                    position: 'absolute',
                    borderLeft: '8px solid transparent',
                    borderRight: '8px solid transparent',
                    borderTop: '6px solid green',
                    transform: 'rotate(-135deg)',
                    animation: 'blink 800ms 6',
                    opacity: 0,
                    // inset: 0,
                  },
                },
              },
              '&.animation-red': {
                '&.MuiButton-root': {
                  width: '100%',
                  position: 'relative',
                  '&::after': {
                    content: "''",
                    right: '-3px',
                    bottom: '0',
                    width: '0',
                    height: '0',
                    position: 'absolute',
                    borderLeft: '8px solid transparent',
                    borderRight: '8px solid transparent',
                    borderTop: `6px solid red`,
                    transform: 'rotate(-50deg)',
                    animation: 'blink 800ms 6',
                    opacity: 0,
                    // inset: 0,
                  },
                },
              },
              '@keyframes blink': {
                '0%': {
                  opacity: 0,
                },
                '49%': {
                  opacity: 0,
                },
                '99%': {
                  opacity: 1,
                },
                '100%': {
                  opacity: 0,
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default SportsbookMarketsOddsWrapper;
