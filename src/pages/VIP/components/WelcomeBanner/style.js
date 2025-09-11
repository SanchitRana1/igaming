import { Box, styled } from '@mui/material';

const WelcomeBannerWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto`,

  '.welcome-banner-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.welcome-banner-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: `${theme.spacing(0, 0, 0.5)} !important`,

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            '.landing-simple-banner-box': {
              padding: `${theme.spacing(0, 2.875)} !important`,

              '.bg-img-box': {
                height: '100% !important',
                backgroundPosition: 'right center !important',
              },

              '.text-box': {
                maxWidth: `${theme.spacing(35.75)} !important`,
                padding: `${theme.spacing(4.375, 0)} !important`,
              },

              '.img-box': {
                maxWidth: `${theme.spacing(20)} !important`,
                margin: `${theme.spacing(1.875)} auto ${theme.spacing(1.25)} !important`,
              },

              '.user-ranking-card-wrapper': {
                maxWidth: '100% !important',
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto`,

    '.welcome-banner-section': {
      '.welcome-banner-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: `${theme.spacing(0, 2)} !important`,

                '.img-box': {
                  maxWidth: `${theme.spacing(15)} !important`,
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto`,

    '.welcome-banner-section': {
      '.welcome-banner-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: `${theme.spacing(0, 1.5)} !important`,

                '.text-box': {
                  padding: `${theme.spacing(2.5, 0, 1.5)} !important`,
                },

                '.img-box': {
                  maxWidth: `${theme.spacing(10)} !important`,
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.welcome-banner-section': {
      '.welcome-banner-wrap': {
        '.landing-simple-banner-wrapper': {
          margin: `${theme.spacing(0, 0, 0.25)} !important`,

          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: `${theme.spacing(0, 1.5)} !important`,

                '.text-box': {
                  padding: `${theme.spacing(2, 0)} !important`,
                },

                '.img-box': {
                  maxWidth: `${theme.spacing(9)} !important`,
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default WelcomeBannerWrapper;
