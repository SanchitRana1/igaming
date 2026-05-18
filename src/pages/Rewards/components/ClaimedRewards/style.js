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

        '.claimed-rewards-cards-grid-box': {
          '--cards-grid-number': '4',
          '--cards-grid-gap': theme.spacing(1.5),
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--cards-grid-number), 1fr)',
          gap: 'var(--cards-grid-gap)',
        },

        '.claimed-rewards-card': {
          height: '100%',
          background: `linear-gradient(160deg, rgba(${theme.palette.success.lightOpacity}, 0.5), transparent)`,
          borderRadius: theme.spacing(0.625),
          padding: theme.spacing(0.125),

          '.text-box': {
            width: '100%',
            height: '100%',
            backgroundColor: theme.palette.cetaceanBlue.main,
            borderRadius: theme.spacing(0.5),
            padding: theme.spacing(0.75),

            '.label-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: theme.spacing(0.5),
            },

            '.amount-text': {
              color: theme.palette.success.light,
              fontSize: theme.spacing(1.125),
              fontWeight: 600,
              lineHeight: 1.4,
              marginTop: theme.spacing(0.25),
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
            width: 'auto',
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

        '.other-bonuses-box': {
          borderTop: `1px solid ${theme.palette.tertiary.main}`,
          paddingTop: theme.spacing(1),
          marginTop: theme.spacing(1),

          '.text-box': {
            width: '100%',

            '.label-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              gap: theme.spacing(0.5),
            },

            '.amount-text': {
              color: theme.palette.success.light,
              fontSize: theme.spacing(1.125),
              fontWeight: 600,
              lineHeight: 1.4,
              marginTop: theme.spacing(0.25),
            },
          },
        },

        '.info-icon-box': {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          svg: {
            width: '100%',
            height: '100%',
            fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
          },

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            opacity: '0.75',
            filter:
              'brightness(0) saturate(100%) invert(100%) sepia(2%) saturate(66%) hue-rotate(125deg) brightness(117%) contrast(87%)',
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 6)',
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
        '.claimed-rewards-box': {
          '.claimed-rewards-cards-grid-box': {
            '--cards-grid-number': '3',
            '--cards-grid-gap': theme.spacing(1.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.claimed-rewards-section': {
      '.claimed-rewards-wrap': {
        '.claimed-rewards-box': {
          '.claimed-rewards-cards-grid-box': {
            '--cards-grid-number': '3',
            '--cards-grid-gap': theme.spacing(1),
          },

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
        '.claimed-rewards-box': {
          '.claimed-rewards-cards-grid-box': {
            '--cards-grid-number': '2',
            '--cards-grid-gap': theme.spacing(0.75),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.claimed-rewards-section': {
      '.claimed-rewards-wrap': {
        '.claimed-rewards-box': {
          '.claimed-rewards-cards-grid-box': {
            '--cards-grid-number': '2',
            '--cards-grid-gap': theme.spacing(0.5),
          },
        },
      },
    },
  },
}));

export default ClaimedRewardsWrapper;
