import { Box, styled } from '@mui/material';

const ProfileWrapper = styled(Box)(({ theme }) => ({
  '.account-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    paddingBottom: theme.spacing(4),
    margin: `${theme.spacing(0)} auto`,

    '.account-wrap': {
      '.custom-input-field-box, .document-upload-wrap': {
        marginBottom: theme.spacing(0),
      },

      '.account-content-card': {
        '.kyc-message-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.125),
          fontWeight: 400,
          lineHeight: 1.4,
          textTransform: 'capitalize',

          strong: {
            fontWeight: 600,
          },

          '.status-text': {
            color: theme.palette.warning.main,
          },
        },
      },
    },
  },
}));

export default ProfileWrapper;
