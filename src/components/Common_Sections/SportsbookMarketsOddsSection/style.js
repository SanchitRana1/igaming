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
                gap: theme.spacing(0.25),
                padding: `${theme.spacing(0.5, 0.75)} !important`,

                span: {
                  width: '100%',
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 500,
                  lineHeight: 1,
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',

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
            },
          },
        },
      },
    },
  },
}));

export default SportsbookMarketsOddsWrapper;
