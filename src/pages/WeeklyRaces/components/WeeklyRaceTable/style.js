import { Box, styled } from '@mui/material';

const WeeklyRaceTableWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(3.75)}`,

  '.weekly-races-table-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.weekly-races-table-wrap': {},
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2.5)}`,

    '.weekly-races-table-section': {
      '.weekly-races-table-wrap': {},
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

    '.weekly-races-table-section': {
      '.weekly-races-table-wrap': {},
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.weekly-races-table-section': {
      '.weekly-races-table-wrap': {},
    },
  },
}));

export default WeeklyRaceTableWrapper;
