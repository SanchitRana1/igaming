import { Box, styled } from '@mui/material';

const VIPWrapper = styled(Box)(({ theme }) => ({
  '.vip-page-wrap': {
    '.vip-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.vip-wrap': {
        '.landing-simple-banner-wrapper': {
          margin: theme.spacing(0, 0, 2),

          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 2.875),

                '.bg-img-box': {
                  height: '100%',
                  backgroundPosition: 'right center',
                },

                '.text-box': {
                  maxWidth: theme.spacing(35.75),
                  padding: theme.spacing(4.375, 0),
                },

                '.img-box': {
                  maxWidth: theme.spacing(27.125),
                  margin: `${theme.spacing(1.875)} ${theme.spacing(4.375)} ${theme.spacing(1.25)} auto}`,
                },
              },
            },
          },
        },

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
        '.vip-wrap': {
          '.landing-simple-banner-wrapper': {
            '.landing-simple-banner-section': {
              '.landing-simple-banner-wrap': {
                '.landing-simple-banner-box': {
                  padding: theme.spacing(0, 2),

                  '.img-box': {
                    maxWidth: theme.spacing(14),
                  },
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.vip-page-wrap': {
      '.vip-section': {
        '.vip-wrap': {
          '.landing-simple-banner-wrapper': {
            '.landing-simple-banner-section': {
              '.landing-simple-banner-wrap': {
                '.landing-simple-banner-box': {
                  padding: theme.spacing(0, 1.5),

                  '.text-box': {
                    padding: theme.spacing(2.5, 0, 1.5),
                  },

                  '.img-box': {
                    maxWidth: theme.spacing(10),
                  },
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-page-wrap': {
      '.vip-section': {
        '.vip-wrap': {
          '.landing-simple-banner-wrapper': {
            '.landing-simple-banner-section': {
              '.landing-simple-banner-wrap': {
                '.landing-simple-banner-box': {
                  padding: theme.spacing(0, 1),

                  '.text-box': {
                    padding: theme.spacing(1, 0),
                  },

                  '.img-box': {
                    maxWidth: theme.spacing(9),
                  },
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default VIPWrapper;
