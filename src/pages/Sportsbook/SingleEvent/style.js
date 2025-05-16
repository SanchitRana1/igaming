import { Box, styled } from '@mui/material';

const SingleEventWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto`,

  '.single-event-page-wrap': {
    '.single-event-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.single-event-wrap': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.tabs-wrapper': {
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          margin: `${theme.spacing(0)} auto ${theme.spacing(1.75)}`,

          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },

        '.MuiAccordion-root.accordion': {
          width: '100%',

          '.accordion-body': {
            padding: theme.spacing(0),
          },
        },

        '.single-event-odds-container': {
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

          '.single-event-odds-grid': {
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
            },
          },
        },
      },
    },
  },
}));

export default SingleEventWrapper;
