import { Box, styled } from '@mui/material';

const PromoBannerWrapper = styled(Box)(({ theme }) => ({
  '.promo-banner-section': {
    '.promo-banner-wrap': {
      '.promo-banner-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,

        '.promo-cards-grid': {
          '--promo-cards-grid-number': '3',
          '--promo-cards-grid-gap': theme.spacing(1),
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--promo-cards-grid-number), 1fr)',
          gap: 'var(--promo-cards-grid-gap)',
        },

        '.promo-card': {
          width: '100%',
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.625),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(1),
          overflow: 'hidden',
          padding: theme.spacing(0, 1),

          '.text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
            padding: theme.spacing(1, 0),

            '.label-text': {
              width: 'fit-content',
              backgroundColor: theme.palette.tertiary.light,
              borderRadius: theme.spacing(0.75),
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.2,
              textAlign: 'center',
              padding: theme.spacing(0.25, 0.625),
            },

            '.title-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(1.25),
              fontWeight: 600,
              lineHeight: 1.4,
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            },

            '.para-text': {
              color: theme.palette.brightGray.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.4,
              WebkitLineClamp: '2',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
            },

            '.text-btn': {
              color: `${theme.palette.secondary.main} !important`,
              fontSize: `${theme.spacing(0.75)} !important`,
              fontWeight: '500 !important',
              lineHeight: '1.4 !important',
            },
          },

          '.img-box': {
            width: '100%',
            maxWidth: theme.spacing(9.375),
            height: '100%',
            padding: theme.spacing(1, 0),

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },

          '.banner-img-box': {
            width: `calc(100% + ${theme.spacing(2)})`,
            aspectRatio: '450/210',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: theme.spacing(0, -1),

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },

          '&:has(.banner-img-box)': {
            // padding: theme.spacing(0),
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 3)',
          '--embla-slide-gap': theme.spacing(0.5),
          width: '100%',
          borderRadius: theme.spacing(0.625),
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

  [theme.breakpoints.down('xl')]: {
    '.promo-banner-section': {
      '.promo-banner-wrap': {
        '.promo-banner-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 2.5)',
            '--embla-slide-gap': theme.spacing(0.375),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.promo-banner-section': {
      '.promo-banner-wrap': {
        '.promo-banner-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 2.1)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.promo-banner-section': {
      '.promo-banner-wrap': {
        '.promo-banner-box': {
          '.promo-card': {
            gap: theme.spacing(0.5),

            '.text-box': {
              gap: theme.spacing(0.375),

              '.title-text': {
                fontSize: theme.spacing(1),
              },
            },

            '.img-box': {
              maxWidth: theme.spacing(8),
            },
          },

          '.embla': {
            '--embla-slide-number': 'calc(100% / 1.7)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.promo-banner-section': {
      '.promo-banner-wrap': {
        '.promo-banner-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 1.3)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.promo-banner-section': {
      '.promo-banner-wrap': {
        '.promo-banner-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 1.1)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },
}));

export default PromoBannerWrapper;
