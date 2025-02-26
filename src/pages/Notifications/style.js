import { Box, styled } from '@mui/material';

const NotificationsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '.notifications-section': {
    '.notifications-wrap': {
      '.notifications-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,
      },
    },
  },
}));

export default NotificationsWrapper;
