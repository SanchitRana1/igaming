import { Box, styled } from '@mui/material';

const ChallengesWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),

  '.challenges-page-wrap': {
    '.challenges-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.challenges-wrap': {
        '.tabs-wrapper': {
          width: '100%',
          margin: `${theme.spacing(1.75)} auto`,

          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },

        '.challenges-grid-box': {
          '--challenges-grid-number': 7,
          '--challenges-grid-gap': theme.spacing(0.75),
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--challenges-grid-number), 1fr)',
          gap: 'var(--challenges-grid-gap)',
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.challenges-page-wrap': {
      '.challenges-section': {
        '.challenges-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.challenges-page-wrap': {
      '.challenges-section': {
        '.challenges-wrap': {
          '.tabs-wrapper': {
            '.tabs-box': {
              '.MuiTabs-root': {
                width: '100%',

                '.MuiButtonBase-root.MuiTab-root': {
                  flexGrow: 1,
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.challenges-page-wrap': {
      '.challenges-section': {
        '.challenges-wrap': {},
      },
    },
  },
}));

export default ChallengesWrapper;
