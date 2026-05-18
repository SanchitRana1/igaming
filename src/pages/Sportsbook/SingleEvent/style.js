import { Box, styled } from '@mui/material';

const SingleEventWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.containerWidth,
  margin: `${theme.spacing(0)} auto`,
  '.outright-markets-wrapper': {
    margin: `${theme.spacing(1.75)} auto`,
  },

  '.tabs-wrapper': {
    width: '100%',
    margin: `${theme.spacing(1.75)} auto`,

    '.tabs-box': {
      '.MuiTabs-root': {
        width: 'fit-content',
      },
    },
  },

  '.data-not-found-wrapper': {
    margin: `${theme.spacing(0)} auto ${theme.spacing(1.75)}`,
  },

  '.single-event-section': {
    '.single-event-wrap': {
      '.single-event-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1.75)} auto`,
    },

    '.data-not-found-wrapper': {
      margin: `${theme.spacing(0)} auto ${theme.spacing(1.75)}`,
    },
  },

  [theme.breakpoints.down('md')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1)} auto`,
    },

    '.data-not-found-wrapper': {
      margin: `${theme.spacing(0)} auto ${theme.spacing(1)}`,
    },
  },
}));

export default SingleEventWrapper;
