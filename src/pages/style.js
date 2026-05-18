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

const TransactionWrapper = styled(Box)(({ theme }) => ({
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

        '.MuiAvatar-root, img': {
          width: theme.spacing(1),
          height: theme.spacing(1),
          objectFit: 'contain',
          objectPosition: 'center',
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

          '.MuiTypography-root': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
          },
        },

        '.MuiListItemText-secondary': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,

          '.MuiTypography-root': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
          },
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
            textAlign: 'right',
          },
        },
      },
    },

    '.status-badge-box': {
      width: 'fit-content',
      display: 'flex',

      '.status-badge': {
        width: 'fit-content',
        minHeight: theme.spacing(1.25),
        borderRadius: theme.spacing(1.25),
        fontSize: theme.spacing(0.625),
        fontWeight: 500,
        lineHeight: 1.2,
        textAlign: 'center',
        padding: theme.spacing(0.25, 0.5),

        '&.success-badge': {
          backgroundColor: theme.palette.success.main,
          color: theme.palette.white.main,
        },

        '&.error-badge': {
          backgroundColor: theme.palette.danger.main,
          color: theme.palette.white.main,
        },
      },

      '.MuiDivider-root': {
        height: 'auto',
        borderColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        margin: theme.spacing(0, 0.25, 0, 0.5),
      },
    },

    '.copy-icon-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      svg: {
        width: theme.spacing(1),
        height: theme.spacing(1),
        fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        cursor: 'pointer',

        '&.copied': {
          fill: theme.palette.success.main,
          cursor: 'default',
        },
      },
    },

    '.wallet-btn-box': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      button: {
        minHeight: 'unset !important',
        fontSize: `${theme.spacing(0.75)} !important`,
        padding: `${theme.spacing(0.125, 0.375)} !important`,
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.MuiList-root.transactions-list': {
      '.MuiListItem-root': {
        padding: theme.spacing(0.5),

        '.status-badge-box': {
          width: 'fit-content',
          display: 'flex',

          '.status-badge': {
            width: 'fit-content',
            minHeight: theme.spacing(0.25),
            borderRadius: theme.spacing(1.25),
            fontSize: theme.spacing(0.425),
            fontWeight: 500,
            lineHeight: 1.2,
            textAlign: 'center',
            padding: theme.spacing(0.25, 0.25),

            '&.success-badge': {
              backgroundColor: theme.palette.success.main,
              color: theme.palette.white.main,
            },

            '&.error-badge': {
              backgroundColor: theme.palette.danger.main,
              color: theme.palette.white.main,
            },
          },

          '.MuiDivider-root': {
            height: 'auto',
            borderColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            margin: theme.spacing(0, 0, 0, 0.2),
          },
        },

        '.MuiListItemIcon-root': {
          width: theme.spacing(1.25),
          minWidth: theme.spacing(1.25),
          height: theme.spacing(1.25),
        },

        '.MuiListItemText-root': {
          '.MuiListItemText-primary': {
            fontSize: theme.spacing(0.55),

            '.MuiTypography-root': {
              fontSize: theme.spacing(0.55),
            },
          },

          '.MuiListItemText-secondary': {
            fontSize: theme.spacing(0.555),

            '.MuiTypography-root': {
              fontSize: theme.spacing(0.55),
            },
          },
        },
      },
    },
  },
}));

export { CommonWrapper, TransactionWrapper };
