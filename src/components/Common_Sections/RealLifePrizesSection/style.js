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
            // '.landing-simple-banner-box': {
            //   alignItems: 'unset',
            //   gap: theme.spacing(0),
            //   padding: theme.spacing(0, 0, 0, 2.875),

            //   '.bg-img-box': {
            //     height: '100%',
            //     backgroundPosition: 'right center',
            //   },

            //   '.text-box': {
            //     maxWidth: theme.spacing(31),
            //     padding: theme.spacing(4, 0),
            //     position: 'absolute',
            //     top: '50%',
            //     left: theme.spacing(2.875),
            //     transform: 'translateY(-50%)',
            //   },

            //   '.img-box': {
            //     maxWidth: '59.71% !important',
            //     maxHeight: `${theme.spacing(17.5)} !important`,
            //     aspectRatio: '824/320',
            //     margin: `${theme.spacing(0)} ${theme.spacing(0)} ${theme.spacing(0)} auto`,

            //     img: {
            //       objectFit: 'cover',
            //       objectPosition: 'left center',
            //     },
            //   },
            // },

            '.landing-simple-banner-box': {
              width: '100%',
              maxHeight: 'unset',
              aspectRatio: '1380/350',
              position: 'relative',

              '.text-box': {
                padding: theme.spacing(0),
                position: 'absolute',
                left: '7%',
                bottom: '14%',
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
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 0, 0, 2)} !important`,

              //   '.text-box': {
              //     maxWidth: '50% !important',
              //     left: theme.spacing(2),
              //   },

              //   '.img-box': {
              //     maxWidth: '100% !important',
              //     opacity: 0.25,
              //   },
              // },

              '.landing-simple-banner-box': {
                '.text-box': {
                  bottom: '10%',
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
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 0, 0, 1.5)} !important`,

              //   '.text-box': {
              //     padding: `${theme.spacing(2.5, 0)} !important`,
              //     position: 'static !important',
              //     left: 'unset !important',
              //     transform: 'none !important',
              //   },

              //   '.img-box': {
              //     maxWidth: `${theme.spacing(31)} !important`,
              //     position: 'absolute',
              //     right: theme.spacing(0),
              //     bottom: theme.spacing(0),
              //   },
              // },

              '.landing-simple-banner-box': {
                aspectRatio: '288/191',

                '.text-box': {
                  bottom: '28%',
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
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 1.5)} !important`,
              //   '.text-box': {
              //     maxWidth: '100% !important',
              //     padding: `${theme.spacing(2, 0)} !important`,
              //   },
              //   '.img-box': {
              //     minHeight: `${theme.spacing(10)} !important`,
              //   },
              // },
            },
          },
        },
      },
    },
  },
}));

export default RealLifePrizesWrapper;
