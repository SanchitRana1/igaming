import { Box, styled } from '@mui/material';

const WeeklyRacesWrapper = styled(Box)(({ theme }) => ({
  '.weekly-races-page-wrap': {
    '.weekly-races-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.weekly-races-wrap': {},
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.weekly-races-page-wrap': {
      '.weekly-races-section': {
        '.weekly-races-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.weekly-races-page-wrap': {
      '.weekly-races-section': {
        '.weekly-races-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.weekly-races-page-wrap': {
      '.weekly-races-section': {
        '.weekly-races-wrap': {},
      },
    },
  },
}));

export default WeeklyRacesWrapper;
