import { Box, styled } from '@mui/material';

const CasinoHomeWrapper = styled(Box)(({ theme }) => ({
  '.casino-home-page-wrap': {
    margin: theme.spacing(0),

    '.casino-home-section': {
      '.casino-home-wrap': {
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
    '.casino-home-page-wrap': {
      '.casino-home-section': {
        '.casino-home-wrap': {
          '.search-field-wrapper, .tabs-wrapper': {
            margin: `${theme.spacing(1.25)} auto`,
          },
        },
      },
    },
  },
  
  [theme.breakpoints.down('md')]: {
    '.casino-home-page-wrap': {
      '.casino-home-section': {
        '.casino-home-wrap': {
          '.search-field-wrapper, .tabs-wrapper': {
            margin: `${theme.spacing(1)} auto`,
          },
        },
      },
    },
  },
}));

export default CasinoHomeWrapper;
