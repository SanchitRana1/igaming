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
    },
  },
}));

export default SportsbookHomeWrapper;
