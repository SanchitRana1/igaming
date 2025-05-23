import { Box, styled } from '@mui/material';

const SingleEventWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto`,

  '.tabs-wrapper': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(1.75)} auto`,

    '.tabs-box': {
      '.MuiTabs-root': {
        width: 'fit-content',
      },
    },
  },

  '.single-event-section': {
    '.single-event-wrap': {
      '.single-event-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.tabs-wrapper': {
          marginTop: theme.spacing(0),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1.75)} auto`,
    },
  },

  [theme.breakpoints.down('md')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1)} auto`,
    },
  },
}));

export default SingleEventWrapper;
