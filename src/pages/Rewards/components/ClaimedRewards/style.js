import { Box, styled } from '@mui/material';

const ClaimedRewardsWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.claimed-rewards-section': {
    '.claimed-rewards-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.claimed-rewards-box': {
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.625),
        padding: theme.spacing(1),

        '.claimed-rewards-card': {
          // backgroundColor: theme.palette.tertiary.main,
          backgroundColor: `rgba(${theme.palette.success.lightOpacity}, 0.15)`,
          border: `1px solid ${theme.palette.success.light}`,
          borderRadius: theme.spacing(0.5),
          padding: theme.spacing(0.75),

          '.text-box': {
            width: '100%',

            '.label-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },

            '.amount-text': {
              color: theme.palette.success.light,
              fontSize: theme.spacing(1.125),
              fontWeight: 600,
              lineHeight: 1.4,
            },
          },
        },

        '.heading-box': {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(1),
          marginBottom: theme.spacing(1),

          '.custom-section-heading-wrapper': {
            marginBottom: theme.spacing(0),
          },

          '.slider-btn-box': {
            border: `1px solid ${theme.palette.tertiary.main}`,
            borderRadius: theme.spacing(1.25),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 7)',
          '--embla-slide-gap': theme.spacing(0.25),
          width: '100%',
          borderRadius: theme.spacing(0.375),
          overflow: 'hidden',

          '.embla__viewport': {
            overflow: 'hidden',
            margin: `${theme.spacing(0)} calc(var(--embla-slide-gap) - var(--embla-slide-gap) - var(--embla-slide-gap))`,

            '.embla__container': {
              display: 'flex',

              '.embla__slide': {
                minWidth: '0',
                flex: '0 0 var(--embla-slide-number)',
                padding: '0 var(--embla-slide-gap)',
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.claimed-rewards-section': {
      '.claimed-rewards-wrap': {
        '.claimed-rewards-box': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.claimed-rewards-section': {
      '.claimed-rewards-wrap': {
        '.claimed-rewards-box': {
          '.heading-box': {
            '.slider-btn-box': {
              '.MuiButtonBase-root': {
                width: `${theme.spacing(2)} !important`,
                minWidth: `${theme.spacing(2)} !important`,
                height: `${theme.spacing(2)} !important`,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.claimed-rewards-section': {
      '.claimed-rewards-wrap': {
        '.claimed-rewards-box': {},
      },
    },
  },
}));

export default ClaimedRewardsWrapper;
