import { Box, styled } from '@mui/material';

const RewardsWrapper = styled(Box)(({ theme }) => ({
  '.rewards-page-wrap': {
    '.rewards-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.rewards-wrap': {},
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.rewards-page-wrap': {
      '.rewards-section': {
        '.rewards-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.rewards-page-wrap': {
      '.rewards-section': {
        '.rewards-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.rewards-page-wrap': {
      '.rewards-section': {
        '.rewards-wrap': {},
      },
    },
  },
}));

export default RewardsWrapper;
