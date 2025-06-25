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
          },
        },
      },
    },
  },
}));
export const TransactionWrapper = styled(Box)(({ theme }) => ({
  '.MuiList-root.transactions-list': {
    padding: theme.spacing(0),

    '.MuiListItem-root': {
      borderRadius: theme.spacing(0.5),
      gap: theme.spacing(0.5),
      padding: theme.spacing(1),

      '&:nth-child(odd)': {
        backgroundColor: theme.palette.tertiary.main,
      },

      '.MuiListItemIcon-root': {
        width: theme.spacing(1.5),
        minWidth: theme.spacing(1.5),
        height: theme.spacing(1.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        svg: {
          width: theme.spacing(1),
          height: theme.spacing(1),
          fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        },
      },

      '.MuiListItemText-root': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.25),
        margin: theme.spacing(0),

        '.MuiListItemText-primary': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
        },

        '.MuiListItemText-secondary': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },

        '.MuiListItemText-primary, .MuiListItemText-secondary': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.25),

          img: {
            width: theme.spacing(1),
            height: theme.spacing(1),
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },

        '&:last-child': {
          alignItems: 'flex-end',

          '.MuiListItemText-primary, .MuiListItemText-secondary': {
            justifyContent: 'flex-end',
          },
        },
      },
    },
  },
}));
export default CommonWrapper;
