import { Box, styled } from '@mui/material';

const ReferralLinkWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.referral-link-section': {
    '.referral-link-wrap': {
      '.referral-link-box': {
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
            lineHeight: 1.3,
          },
        },

        '.referral-link-form-box': {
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
    margin: theme.spacing(2.5, 0),

    '.referral-link-section': {
      '.referral-link-wrap': {
        '.referral-link-box': {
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
    margin: theme.spacing(2, 0),
  },

  [theme.breakpoints.down('sm')]: {
    '.referral-link-section': {
      '.referral-link-wrap': {
        '.referral-link-box': {
          padding: theme.spacing(1),

          '.referral-link-form-box': {
            maxWidth: 'unset',
            flexDirection: 'column',
            gap: theme.spacing(0.75),
          },
        },
      },
    },
  }
}));

export default ReferralLinkWrapper;
