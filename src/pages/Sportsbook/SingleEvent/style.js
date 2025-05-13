import { Box, styled } from '@mui/material';

const SingleEventWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(2)} auto`,

  '.single-event-page-wrap': {
    '.single-event-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.single-event-wrap': {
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
}));

export default SingleEventWrapper;
