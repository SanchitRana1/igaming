import { Box, styled } from '@mui/material';

const TransferVIPStatusWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.transfer-vip-status-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.transfer-vip-status-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: theme.spacing(0),
        cursor: 'pointer',

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            // '.landing-simple-banner-box': {
            //   minHeight: `${theme.spacing(21.875)} !important`,
            //   alignItems: 'unset !important',
            //   gap: `${theme.spacing(0)} !important`,
            //   padding: `${theme.spacing(0, 0, 0, 2.875)} !important`,

            //   '.text-box': {
            //     padding: theme.spacing(0),
            //     position: 'absolute',
            //     left: '7%',
            //     bottom: '14%',

            //     button: {
            //       backgroundColor: 'transparent !important',
            //       border: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.5) !important`,
            //       borderRadius: '999px !important',
            //       color: `${theme.palette.secondary.main} !important`,
            //       marginTop: theme.spacing(0),

            //       '&:hover': {
            //         backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.15) !important`,
            //       },
            //     },
            //   },

            //   '.bg-img-box': {
            //     height: '100% !important',
            //     backgroundPosition: 'right center !important',
            //   },

            //   '.text-box': {
            //     maxWidth: `${theme.spacing(39.625)} !important`,
            //     padding: `${theme.spacing(2, 0)} !important`,
            //     position: 'absolute !important',
            //     top: '50% !important',
            //     left: `${theme.spacing(2.875)} !important`,
            //     transform: 'translateY(-50%) !important',

            //     '.title-text': {
            //       color: `${theme.palette.secondary.main} !important`,
            //     },

            //     '.list-text-box': {
            //       display: 'flex !important',
            //       justifyContent: 'flex-start !important',
            //       alignItems: 'flex-start !important',
            //       flexDirection: 'column !important',
            //       gap: `${theme.spacing(0.75)} !important`,

            //       '.list-item': {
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
            //     maxWidth: '34.93% !important',
            //     aspectRatio: '482/338 !important',
            //     margin: `${theme.spacing(0)} ${theme.spacing(8.125)} ${theme.spacing(0)} auto !important`,

            //     img: {
            //       objectFit: 'contain !important',
            //       objectPosition: 'center bottom !important',
            //     },

            //     '.bg-circle': {
            //       width: '75% !important',
            //       filter: 'blur(100px) !important',
            //       position: 'absolute !important',
            //       top: '50% !important',
            //       left: '50% !important',
            //       transform: 'translate(-50%, -50%) !important',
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
                left: '4%',
                bottom: '12%',
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.transfer-vip-status-section': {
      '.transfer-vip-status-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                '.text-box': {
                  bottom: '8%',
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.transfer-vip-status-section': {
      '.transfer-vip-status-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 2)} !important`,

              //   '.text-box': {
              //     maxWidth: `calc(100% - ${theme.spacing(4)}) !important`,
              //     left: `${theme.spacing(2)} !important`,
              //   },

              //   '.img-box': {
              //     maxWidth: '100% !important',
              //     opacity: '0.25 !important',
              //   },
              // },

              '.landing-simple-banner-box': {
                '.text-box': {
                  bottom: '8%',

                  button: {
                    minHeight: `${theme.spacing(2)} !important`,
                    fontSize: `${theme.spacing(0.75)} !important`,
                    padding: `${theme.spacing(0.375, 1)} !important`,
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
    margin: `${theme.spacing(2, 0)}`,

    '.transfer-vip-status-section': {
      '.transfer-vip-status-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   minHeight: 'unset !important',
              //   padding: `${theme.spacing(0, 1.5)} !important`,

              //   '.text-box': {
              //     maxWidth: '100% !important',
              //     padding: `${theme.spacing(2.5, 0)} !important`,
              //     position: 'static !important',
              //     left: 'unset !important',
              //     transform: 'none !important',
              //   },

              //   '.img-box': {
              //     maxWidth: `${theme.spacing(31)} !important`,
              //     position: 'absolute !important',
              //     right: `${theme.spacing(0)} !important`,
              //     top: `${theme.spacing(0)} !important`,
              //   },
              // },

              '.landing-simple-banner-box': {
                aspectRatio: '288/191',

                '.text-box': {
                  left: '5%',
                  bottom: '12%',
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.transfer-vip-status-section': {
      '.transfer-vip-status-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              // '.landing-simple-banner-box': {
              //   padding: `${theme.spacing(0, 1.5)} !important`,
              //   '.text-box': {
              //     padding: `${theme.spacing(2, 0)} !important`,
              //   },
              //   '.img-box': {
              //     minHeight: `${theme.spacing(10)} !important`,
              //     margin: `${theme.spacing(0)} ${theme.spacing(0)} ${theme.spacing(0)} auto !important`,
              //   },
              // },
            },
          },
        },
      },
    },
  },
}));

export default TransferVIPStatusWrapper;
