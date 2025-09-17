import { Box, styled } from '@mui/material';

const VIPMillionDollarClubWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-million-dollar-club-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.vip-million-dollar-club-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: `${theme.spacing(0)} !important`,

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            // '.landing-simple-banner-box': {
            //   maxHeight: 'unset !important',
            //   gap: `${theme.spacing(0)} !important`,
            //   padding: `${theme.spacing(0, 2.875)} !important`,

            //   '.bg-img-box': {
            //     height: '100% !important',
            //     backgroundPosition: 'right center !important',
            //   },

            //   '.text-box': {
            //     maxWidth: `${theme.spacing(31)} !important`,
            //     padding: `${theme.spacing(2, 0)} !important`,

            //     '.title-text': {
            //       width: '100% !important',
            //       background: `linear-gradient(${theme.palette.sunglow.main}, ${theme.palette.orangeRYB.main}) !important`,
            //       WebkitBackgroundClip: 'text !important',
            //       WebkitTextFillColor: 'transparent !important',
            //     },

            //     '.para-text': {
            //       width: '100% !important',
            //     },

            //     '.list-text-box': {
            //       width: '100% !important',
            //       display: 'flex !important',
            //       justifyContent: 'flex-start !important',
            //       alignItems: 'flex-start !important',
            //       flexDirection: 'column !important',
            //       gap: `${theme.spacing(0.75)} !important`,

            //       '.list-item': {
            //         width: '100% !important',
            //         color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,
            //         fontSize: `${theme.spacing(0.875)} !important`,
            //         fontWeight: '400 !important',
            //         lineHeight: '1.4 !important',
            //         display: 'flex !important',
            //         justifyContent: 'flex-start !important',
            //         alignItems: 'flex-start !important',
            //         gap: `${theme.spacing(0.75)} !important`,

            //         svg: {
            //           width: `${theme.spacing(1)} !important`,
            //           minWidth: `${theme.spacing(1)} !important`,
            //           height: `${theme.spacing(1)} !important`,
            //           fill: `${theme.palette.sunglow.main} !important`,
            //         },
            //       },
            //     },
            //   },

            //   '.img-box': {
            //     maxWidth: `${theme.spacing(40)} !important`,
            //     margin: `${theme.spacing(1.5)} auto`,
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

    '.vip-million-dollar-club-section': {
      '.vip-million-dollar-club-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 2)} !important`,

              //   '.img-box': {
              //     maxWidth: `${theme.spacing(30)} !important`,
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

    '.vip-million-dollar-club-section': {
      '.vip-million-dollar-club-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 1.5)} !important`,

              //   '.text-box': {
              //     maxWidth: `100% !important`,
              //     padding: `${theme.spacing(2.5, 0)} !important`,

              //     '.list-text-box': {
              //       display: 'grid !important',
              //       gridTemplateColumns: 'repeat(2, 1fr) !important',
              //     },
              //   },

              //   '.img-box': {
              //     maxWidth: `${theme.spacing(17)} !important`,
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
    '.vip-million-dollar-club-section': {
      '.vip-million-dollar-club-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 1.5)} !important`,
              //   '.text-box': {
              //     padding: `${theme.spacing(2, 0)} !important`,
              //   },
              //   '.img-box': {
              //     maxWidth: `${theme.spacing(10)} !important`,
              //   },
              // },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.vip-million-dollar-club-section': {
      '.vip-million-dollar-club-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   '.text-box': {
              //     '.list-text-box': {
              //       display: 'flex !important',
              //     },
              //   },
              // },
            },
          },
        },
      },
    },
  },
}));

export default VIPMillionDollarClubWrapper;
