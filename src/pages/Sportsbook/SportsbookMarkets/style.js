import { Box, styled } from '@mui/material';

const SportsbookMarketsWrapper = styled(Box)(({ theme }) => ({
  '.sportsbook-markets-page-wrap': {
    margin: theme.spacing(0),

    '.sportsbook-markets-section': {
      '.sportsbook-markets-wrap': {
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
  },
  
  [theme.breakpoints.down('md')]: {
  },
}));

export default SportsbookMarketsWrapper;
