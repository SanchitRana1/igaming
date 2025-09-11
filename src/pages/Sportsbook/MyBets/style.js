import { Box, styled } from '@mui/material';

const MyBetsWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),

  '.my-bets-page-wrap': {
    '.my-bets-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.my-bets-wrap': {
        '.tabs-wrapper': {
          width: '100%',
          margin: `${theme.spacing(1.75)} auto`,

          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },

        '.bets-type-dropdown-box': {
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: theme.spacing(0.75),
          marginBottom: theme.spacing(1),
        },

        '.my-bets-grid-box': {
          '--my-bets-grid-number': 3,
          '--my-bets-grid-gap': theme.spacing(1),
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--my-bets-grid-number), 1fr)',
          gap: 'var(--my-bets-grid-gap)',
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.my-bets-page-wrap': {
      '.my-bets-section': {
        '.my-bets-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.my-bets-page-wrap': {
      '.my-bets-section': {
        '.my-bets-wrap': {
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
    '.my-bets-page-wrap': {
      '.my-bets-section': {
        '.my-bets-wrap': {},
      },
    },
  },
}));

export default MyBetsWrapper;
