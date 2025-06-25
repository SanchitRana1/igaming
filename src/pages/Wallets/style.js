import { Box, styled } from '@mui/material';

const WalletListWrapper = styled(Box)(({ theme }) => ({
  color: theme.palette.text.primary,

  '.wallet-balance-summary': {
    display: 'flex',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),

    '& > div': {
      flex: 1,
      padding: theme.spacing(2),
      borderRadius: theme.spacing(1),
      backgroundColor: theme.palette.tertiary.main,

      'span.label': {
        fontSize: theme.typography.pxToRem(12),
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      },

      'span.amount': {
        fontWeight: 600,
        color: theme.palette.success.main,
        fontSize: theme.typography.pxToRem(16),
      },
    },
  },

  '.wallet-controls': {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing(2),

    '.MuiSwitch-root': {
      marginRight: theme.spacing(1),
    },

    '.search-input': {
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(1),

      '& input': {
        color: theme.palette.white.main,
      },

      '& svg': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      },
    },
  },

  '.wallet-section': {
    marginTop: theme.spacing(3),

    '.wallet-section-title': {
      marginBottom: theme.spacing(1),
      color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      fontWeight: 500,
    },

    '.MuiList-root': {
      backgroundColor: 'transparent',
      borderRadius: theme.spacing(1),
      padding: 0,

      '.MuiListItem-root': {
        borderRadius: theme.spacing(0.5),
        gap: theme.spacing(0.5),
        padding: theme.spacing(1),

        '&:nth-child(odd)': {
          backgroundColor: theme.palette.tertiary.main,
        },

        '.MuiListItemIcon-root': {
          width: theme.spacing(3),
          minWidth: theme.spacing(3),
          height: theme.spacing(3),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          '.MuiAvatar-root': {
            width: theme.spacing(2),
            height: theme.spacing(2),
            fontSize: theme.typography.pxToRem(10),
            // backgroundColor: theme.palette.grey[700],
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
            fontSize: theme.spacing(0.75),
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

        '.wallet-amount-actions': {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',

          '.amount': {
            color: theme.palette.white.main,
            fontWeight: 600,
          },

          '.MuiButton-root': {
            minWidth: 64,
            padding: 0,
            fontSize: theme.typography.pxToRem(11),
            textTransform: 'uppercase',
          },

          '.deposit': {
            color: theme.palette.success.main,
          },

          '.withdraw': {
            color: theme.palette.info.main,
          },
        },
      },
    },
  },
}));

export default WalletListWrapper;
