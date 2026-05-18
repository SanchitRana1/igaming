import { Box, styled } from '@mui/material';

const LandingWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),

  '.landing-page-wrap': {
    '.landing-section': {
      '.landing-wrap': {
        '.landing-banner-slider-wrapper': {
          '.landing-banner-slider-section': {
            '.landing-banner-slider-wrap': {
              '.landing-banner-slider-box': {
                '.landing-simple-banner-wrapper': {
                  '.landing-simple-banner-section': {
                    '.landing-simple-banner-wrap': {
                      '.landing-simple-banner-box': {
                        width: '100%',
                        aspectRatio: '1616/350',
                        position: 'relative',

                        '.text-box': {
                          padding: theme.spacing(0),
                          position: 'absolute',
                          left: '15%',
                          bottom: '17%',

                          button: {
                            backgroundColor: 'transparent !important',
                            border: `3px solid rgba(${theme.palette.white.mainOpacity}, 1) !important`,
                            borderRadius: '999px !important',
                            color: `rgba(${theme.palette.white.mainOpacity}, 1) !important`,
                            marginTop: theme.spacing(0),

                            '&:hover': {
                              backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.15) !important`,
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },

        '.tabs-wrapper': {
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          margin: `${theme.spacing(1.75)} auto`,
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.landing-page-wrap': {
      '.landing-section': {
        '.landing-wrap': {
          '.landing-banner-slider-wrapper': {
            '.landing-banner-slider-section': {
              '.landing-banner-slider-wrap': {
                '.landing-banner-slider-box': {
                  '.landing-simple-banner-wrapper': {
                    '.landing-simple-banner-section': {
                      '.landing-simple-banner-wrap': {
                        '.landing-simple-banner-box': {
                          '.text-box': {
                            bottom: '10%',
                            top: '65%',
                            left: '8%',

                            button: {
                              minHeight: `${theme.spacing(2)} !important`,
                              padding: `${theme.spacing(0.25, 1)} !important`,
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },

          '.tabs-wrapper': {
            margin: `${theme.spacing(1.25)} auto`,
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.landing-page-wrap': {
      '.landing-section': {
        '.landing-wrap': {
          '.landing-banner-slider-wrapper': {
            '.landing-banner-slider-section': {
              '.landing-banner-slider-wrap': {
                '.landing-banner-slider-box': {
                  '.landing-simple-banner-wrapper': {
                    '.landing-simple-banner-section': {
                      '.landing-simple-banner-wrap': {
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
          },

          '.tabs-wrapper': {
            margin: `${theme.spacing(1)} auto`,
          },
        },
      },
    },
  },
}));

export default LandingWrapper;
