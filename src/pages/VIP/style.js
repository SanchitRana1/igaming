import { Box, styled } from '@mui/material';

const VIPWrapper = styled(Box)(({ theme }) => ({
  '.vip-page-wrap': {
    '.vip-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.vip-wrap': {
        '.vip-steps-grid-box': {
          '--vip-steps-grid-number': 3,
          '--vip-steps-grid-gap': theme.spacing(0.5),
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--vip-steps-grid-number), 1fr)',
          gap: 'var(--vip-steps-grid-gap)',
        },

        '.vip-step-card': {
          width: '100%',
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.5),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: theme.spacing(0.75, 1),

          '.text-box': {
            '.vip-step-label-text': {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
              lineHeight: 1.4,
            },

            '.vip-step-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
            },
          },

          '.icon-box': {
            width: theme.spacing(2.25),
            minWidth: theme.spacing(2.25),
            height: theme.spacing(2.25),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            svg: {
              width: '100%',
              height: '100%',
              fill: theme.palette.tertiary.main,
            },

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.vip-page-wrap': {
      '.vip-section': {
        '.vip-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.vip-page-wrap': {
      '.vip-section': {
        '.vip-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-page-wrap': {
      '.vip-section': {
        '.vip-wrap': {
          '.vip-steps-grid-box': {
            '--vip-steps-grid-gap': theme.spacing(0.25),
          },

          '.vip-step-card': {
            '.icon-box': {
              width: theme.spacing(1.5),
              minWidth: theme.spacing(1.5),
              height: theme.spacing(1.5),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.vip-page-wrap': {
      '.vip-section': {
        '.vip-wrap': {
          '.vip-steps-grid-box': {
            '--vip-steps-grid-number': 1,
          },
        },
      },
    },
  },
}));

export default VIPWrapper;
