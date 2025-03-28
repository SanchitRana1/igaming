import { Box, styled } from '@mui/material';

const CommonWrapper = styled(Box)(({ theme }) => ({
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

  '.responsible-gambling-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    paddingBottom: theme.spacing(4),
    margin: `${theme.spacing(0)} auto`,

    '.responsible-gambling-wrap': {
      '.custom-input-field-box': {
        marginBottom: theme.spacing(0),
      },

      '.responsible-gambling-content-card': {
        '.text-box': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.75),

          '.heading-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.125),
            fontWeight: 400,
            lineHeight: 1.4,
            textTransform: 'capitalize',
  
            strong: {
              fontWeight: 600,
            },
          },
  
          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
          }
        }
      },
    },
  },
}));

export default CommonWrapper;
