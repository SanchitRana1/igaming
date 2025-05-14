import { Box, styled } from '@mui/material';

const SportsbookHomeWrapper = styled(Box)(({ theme }) => ({
  '.sportsbook-home-page-wrap': {
    margin: theme.spacing(0),

    '.sportsbook-home-section': {
      '.sportsbook-home-wrap': {
        '.search-field-wrapper, .tabs-wrapper': {
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          margin: `${theme.spacing(1.75)} auto`,
        },

        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },
      },
    },

    '.heading-wrap': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      margin: theme.spacing(1.75, 0, -1),

      '.heading-text-box': {
        '--heading-text-color': theme.palette.white.main,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.75),

        '.icon-box': {
          width: theme.spacing(1.25),
          minWidth: theme.spacing(1.25),
          height: theme.spacing(1.25),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          svg: {
            width: 'inherit',
            height: 'inherit',
            fill: 'var(--heading-text-color)',
          },
        },

        '.heading-text': {
          color: 'var(--heading-text-color)',
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
        },
      },

      '.heading-btn-box': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: theme.spacing(0.75),

        '.text-btn': {
          color: `${theme.palette.secondary.main} !important`,
        },

        '.slider-btn-box': {
          border: `1px solid ${theme.palette.tertiary.main}`,
          borderRadius: theme.spacing(1.25),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.sportsbook-home-page-wrap': {
      '.sportsbook-home-section': {
        '.sportsbook-home-wrap': {
          '.search-field-wrapper, .tabs-wrapper': {
            margin: `${theme.spacing(1.25)} auto`,
          },
        },
      },

      '.heading-wrap': {
        '.heading-text-box': {
          '.icon-box': {
            width: theme.spacing(1.125),
            minWidth: theme.spacing(1.125),
            height: theme.spacing(1.125),
          },

          '.heading-text': {
            fontSize: theme.spacing(1.125),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.sportsbook-home-page-wrap': {
      '.sportsbook-home-section': {
        '.sportsbook-home-wrap': {
          '.search-field-wrapper, .tabs-wrapper': {
            margin: `${theme.spacing(1)} auto`,
          },
        },
      },

      '.heading-wrap': {
        '.heading-text-box': {
          gap: theme.spacing(0.5),

          '.icon-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
          },

          '.heading-text': {
            fontSize: theme.spacing(1),
          },
        },

        '.heading-btn-box': {
          gap: theme.spacing(0.375),

          '.slider-btn-box': {
            '.MuiButtonBase-root': {
              width: `${theme.spacing(2)} !important`,
              minWidth: `${theme.spacing(2)} !important`,
              height: `${theme.spacing(2)} !important`,
            },
          },
        },
      },
    },
  },
}));

export default SportsbookHomeWrapper;
