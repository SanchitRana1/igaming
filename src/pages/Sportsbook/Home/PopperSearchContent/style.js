import { Box, styled } from '@mui/material';

const PopperSearchContentWrapper = styled(Box)(({ theme }) => ({
  '&.popper-search-content-wrapper': {
    width: '100%',

    '.tabs-wrapper.popper-search-content-tabs-wrapper': {
      margin: `${theme.spacing(0)} !important`,

      '.tabs-box': {
        '.MuiTabs-root': {
          backgroundColor: theme.palette.cetaceanBlue.main,
        },
      },
    },

    '.popper-search-content-markets-section': {
      width: '100%',
      borderBottom: `1px solid ${theme.palette.darkElectricBlue.main}`,
      display: 'flex',
      flexDirection: 'column',
      padding: theme.spacing(1, 0.75, 0.75),
      gap: theme.spacing(1),

      '.popper-search-content-markets-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),
        '.status-box': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: theme.spacing(0.5),

          '.live-label': {
            width: 'fit-content',
            minHeight: theme.spacing(1.25),
            backgroundColor: theme.palette.danger.light,
            borderRadius: theme.spacing(0.25),
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1,
            textAlign: 'center',
            whiteSpace: 'nowrap',
            padding: theme.spacing(0.25, 0.375),
            animation: 'liveLabelBlink 3000ms linear infinite',

            '@keyframes liveLabelBlink': {
              '0%, 100%': {
                backgroundColor: theme.palette.danger.light,
              },

              '33.333%': {
                backgroundColor: theme.palette.danger.main,
              },

              '66.666%': {
                backgroundColor: theme.palette.danger.dark,
              },
            },
          },

          '.score-status': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          },
        },

        '.odds-teams-name-wrap': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: theme.spacing(0.75),

          '.odds-teams-name-box': {
            display: 'flex',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
            overflow: 'hidden',
            cursor: 'pointer',

            '.text-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: theme.spacing(0.5),
              overflow: 'hidden',

              '.odds-team-name': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: theme.spacing(0.25),
                overflow: 'hidden',
                position: 'relative',
              },
            },
          },

          '.odds-markets-count-box': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',

            '.markets-count-btn': {
              minHeight: 'unset !important',
              padding: `${theme.spacing(0.125, 0.375)} !important`,
            },
          },
        },

        '.status-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '.custom-breadcrumbs-wrapper': {
          margin: theme.spacing(0, -0.5),

          '.breadcrumbs-box': {
            '.MuiBreadcrumbs-ol': {
              minHeight: 'unset',

              li: {
                minHeight: 'unset',
                padding: theme.spacing(0, 0.5),
              },
            },
          },
        },
      },
    },
  },
}));

export default PopperSearchContentWrapper;
