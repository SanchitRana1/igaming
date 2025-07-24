import { Box, styled } from '@mui/material';

const RealLifePrizesWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.real-life-prizes-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.real-life-prizes-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: theme.spacing(0),

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            '.landing-simple-banner-box': {
              gap: theme.spacing(0),
              padding: theme.spacing(0, 0, 0, 2.875),

              '.bg-img-box': {
                height: '100%',
                backgroundPosition: 'right center',
              },

              '.text-box': {
                maxWidth: theme.spacing(31),
                padding: theme.spacing(4.5, 0),
              },

              '.img-box': {
                maxWidth: theme.spacing(51.5),
                margin: `${theme.spacing(0)} ${theme.spacing(0)} ${theme.spacing(0)} auto}`,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.real-life-prizes-section': {
      '.real-life-prizes-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 0, 0, 2),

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
    margin: `${theme.spacing(2, 0)}`,

    '.real-life-prizes-section': {
      '.real-life-prizes-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 0, 0, 1.5),

                '.text-box': {
                  padding: theme.spacing(2.5, 0),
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
    '.real-life-prizes-section': {
      '.real-life-prizes-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 0, 0, 1),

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
