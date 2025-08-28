import { Box, styled } from '@mui/material';

const DailyRewardsWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.daily-rewards-section': {
    '.daily-rewards-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.daily-rewards-box': {
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.625),
        padding: theme.spacing(1),

        '.days-counter-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          margin: `${theme.spacing(0)} auto ${theme.spacing(0.75)}`,

          '.days-counter': {
            width: 'fit-content',
            minHeight: theme.spacing(1.5),
            backgroundColor: theme.palette.oxfordBlue.main,
            border: `1px solid ${theme.palette.primary.main}`,
            borderRadius: theme.spacing(1.5),
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            lineHeight: 1.2,
            textAlign: 'center',
            whiteSpace: 'nowrap',
            display: 'block',
            padding: theme.spacing(0.25, 0.625),
          },

          '.MuiDivider-root': {
            width: `calc(100% + ${theme.spacing(0.5)})`,
            borderColor: theme.palette.primary.main,
            zIndex: -1,
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          },
        },

        '.daily-rewards-card': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.5),
          padding: theme.spacing(0.75),

          '.daily-rewards-card-body': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.75),

            '.img-box': {
              width: theme.spacing(2.5),
              minWidth: theme.spacing(2.5),
              height: theme.spacing(2.5),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              svg: {
                width: '100%',
                height: '100%',
                fill: theme.palette.white.main,
              },

              img: {
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.text-box': {
              width: '100%',

              '.title-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                display: 'block',
              },

              '.subtitle-text': {
                color: theme.palette.coolGrey.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 600,
                lineHeight: 1.4,
                fontStyle: 'italic',
                display: 'block',
              },
            },
          },

          button: {
            width: '100%',
            marginTop: theme.spacing(1),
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
                minWidth: theme.spacing(10),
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

    '.daily-rewards-section': {
      '.daily-rewards-wrap': {
        '.daily-rewards-box': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.daily-rewards-section': {
      '.daily-rewards-wrap': {
        '.daily-rewards-box': {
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
    '.daily-rewards-section': {
      '.daily-rewards-wrap': {
        '.daily-rewards-box': {},
      },
    },
  },
}));

export default DailyRewardsWrapper;
