import { Box, styled } from '@mui/material';

const RealLifePrizesWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(0.75)}`,

  '.welcome-banner-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.welcome-banner-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: theme.spacing(0, 0, 0.75),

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
                maxWidth: theme.spacing(20),
                margin: `${theme.spacing(1.875)} ${theme.spacing(4.375)} ${theme.spacing(1.25)} auto}`,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(0.75)}`,

    '.welcome-banner-section': {
      '.welcome-banner-wrap': {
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

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(0.75)}`,

    '.welcome-banner-section': {
      '.welcome-banner-wrap': {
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

  [theme.breakpoints.down('sm')]: {
    '.welcome-banner-section': {
      '.welcome-banner-wrap': {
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
}));

export default RealLifePrizesWrapper;
