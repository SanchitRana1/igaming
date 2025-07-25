import { Box, styled } from '@mui/material';

const RacesWrapper = styled(Box)(({ theme }) => ({
  '.races-page-wrap': {
    '.races-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.races-wrap': {},
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.races-page-wrap': {
      '.races-section': {
        '.races-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.races-page-wrap': {
      '.races-section': {
        '.races-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.races-page-wrap': {
      '.races-section': {
        '.races-wrap': {},
      },
    },
  },
}));

export default RacesWrapper;
