import { Box, styled } from '@mui/material';

const RedeemCodeWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.redeem-code-section': {
    '.redeem-code-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.redeem-code-box': {
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        gap: theme.spacing(1.25),
        padding: theme.spacing(1.5, 2),

        '.text-box': {
          width: '100%',

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.25),
            fontWeight: 600,
            lineHeight: 1.4,
          },
        },

        '.redeem-code-form-box': {
          width: '100%',
          maxWidth: theme.spacing(39),
          display: 'flex',
          gap: theme.spacing(1.25),

          '.custom-input-field-box': {
            width: '100%',
            marginBottom: theme.spacing(0),
          },

          button: {
            whiteSpace: 'nowrap',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.redeem-code-section': {
      '.redeem-code-wrap': {
        '.redeem-code-box': {
          flexDirection: 'column',
          gap: theme.spacing(1.25),
          padding: theme.spacing(1.25, 1.5),

          '.text-box': {
            '.title-text': {
              fontSize: theme.spacing(1.125),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.redeem-code-section': {
      '.redeem-code-wrap': {
        '.redeem-code-box': {
          '.text-box': {
            '.title-text': {
              fontSize: theme.spacing(1),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.redeem-code-section': {
      '.redeem-code-wrap': {
        '.redeem-code-box': {
          padding: theme.spacing(1),

          '.redeem-code-form-box': {
            maxWidth: 'unset',
            flexDirection: 'column',
            gap: theme.spacing(0.75),
          },
        },
      },
    },
  },
}));

export default RedeemCodeWrapper;
