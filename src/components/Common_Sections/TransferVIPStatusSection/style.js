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

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            '.landing-simple-banner-box': {
              minHeight: theme.spacing(21.875),
              alignItems: 'unset',
              gap: theme.spacing(0),
              padding: theme.spacing(0, 0, 0, 2.875),

              '.bg-img-box': {
                height: '100%',
                backgroundPosition: 'right center',
              },

              '.text-box': {
                maxWidth: theme.spacing(39.625),
                padding: theme.spacing(4, 0),
                position: 'absolute',
                top: '50%',
                left: theme.spacing(2.875),
                transform: 'translateY(-50%)',

                '.title-text': {
                  color: theme.palette.secondary.main,
                },

                '.list-text-box': {
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'flex-start',
                  flexDirection: 'column',
                  gap: theme.spacing(0.75),

                  '.list-item': {
                    color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
                    fontSize: theme.spacing(0.875),
                    fontWeight: 400,
                    lineHeight: 1.4,
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    gap: theme.spacing(0.75),

                    svg: {
                      width: theme.spacing(1),
                      minWidth: theme.spacing(1),
                      height: theme.spacing(1),
                      fill: theme.palette.sunglow.main,
                    },
                  },
                },
              },

              '.img-box': {
                maxWidth: '34.93% !important',
                aspectRatio: '482/338',
                margin: `${theme.spacing(0)} ${theme.spacing(8.125)} ${theme.spacing(0)} auto`,

                img: {
                  objectFit: 'contain',
                  objectPosition: 'center bottom',
                },

                '.bg-circle': {
                  width: '75%',
                  filter: 'blur(100px)',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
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
              '.landing-simple-banner-box': {
                padding: `${theme.spacing(0, 0, 0, 2)} !important`,

                '.text-box': {
                  maxWidth: '50% !important',
                  left: theme.spacing(2),
                },

                '.img-box': {
                  maxWidth: '100% !important',
                  opacity: 0.25,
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
              '.landing-simple-banner-box': {
                minHeight: 'unset',
                padding: `${theme.spacing(0, 0, 0, 1.5)} !important`,

                '.text-box': {
                  maxWidth: '100% !important',
                  padding: `${theme.spacing(2.5, 0)} !important`,
                  position: 'static !important',
                  left: 'unset !important',
                  transform: 'none !important',
                },

                '.img-box': {
                  maxWidth: `${theme.spacing(31)} !important`,
                  position: 'absolute',
                  right: theme.spacing(0),
                  bottom: theme.spacing(0),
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
              '.landing-simple-banner-box': {
                padding: `${theme.spacing(0, 1.5)} !important`,

                '.text-box': {
                  padding: `${theme.spacing(2, 0)} !important`,
                },

                '.img-box': {
                  minHeight: `${theme.spacing(10)} !important`,
                  margin: `${theme.spacing(0)} ${theme.spacing(0)} ${theme.spacing(0)} auto`,
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default TransferVIPStatusWrapper;
