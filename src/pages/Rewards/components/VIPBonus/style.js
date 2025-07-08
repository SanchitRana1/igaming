import { Box, styled } from '@mui/material';

const VIPBonusWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-bonus-section': {
    '.vip-bonus-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.vip-bonus-box': {
        '.vip-bonus-grid': {
          '--vip-bonus-grid-number': '2',
          '--vip-bonus-grid-gap': theme.spacing(2),
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--vip-bonus-grid-number), 1fr)',
          gap: 'var(--vip-bonus-grid-gap)',
        },

        '.vip-bonus-card': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.75),
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.5),
          padding: theme.spacing(1),

          '.MuiLinearProgress-root': {
            width: '100%',
            height: theme.spacing(0.5),
            backgroundColor: theme.palette.secondary.light,
            borderRadius: theme.spacing(0.5),

            '.MuiLinearProgress-bar': {
              backgroundColor: theme.palette.secondary.dark,
              borderRadius: 'inherit',
            },
          },

          '.btn-label-text': {
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: theme.spacing(0.75),
            marginTop: 'auto',

            span: {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },
        },

        '.vip-bonus-details-card': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.75),
          padding: theme.spacing(1),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.vip-bonus-section': {
      '.vip-bonus-wrap': {
        '.vip-bonus-box': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.vip-bonus-section': {
      '.vip-bonus-wrap': {
        '.vip-bonus-box': {},
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-bonus-section': {
      '.vip-bonus-wrap': {
        '.vip-bonus-box': {},
      },
    },
  },
}));

export default VIPBonusWrapper;
