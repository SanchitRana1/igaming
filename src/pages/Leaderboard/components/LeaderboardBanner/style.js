import { Box, styled } from '@mui/material';

const RaceBanner = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(3.75)}`,

  '.races-banner-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.races-banner-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: theme.spacing(0),

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            '.landing-simple-banner-box': {
              padding: theme.spacing(0, 2.875),

              '.bg-img-box': {
                height: '100%',
                backgroundPosition: 'right center',
              },

              '.race-banner-data-wrap': {
                maxWidth: theme.spacing(35.75),
                padding: theme.spacing(3, 0),
              },

              '.img-box': {
                maxWidth: theme.spacing(20),
                margin: `${theme.spacing(0)} ${theme.spacing(9.375)} ${theme.spacing(0)} auto}`,
              },
            },
          },
        },
      },

      '.race-banner-data-wrap': {
        width: '100%',
        '.race-banner-data-box': {
          '.title-text-box': {
            fontStyle: 'italic',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: theme.spacing(1),
            width: '100%',
            filter: `drop-shadow(0.25rem 0.25rem 0.125rem ${theme.palette.black.main})`,

            '.title-text': {
              background: `linear-gradient(${theme.palette.sunglow.main}, ${theme.palette.orangeRYB.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: theme.spacing(1.75),
              fontWeight: 800,
              lineHeight: 1.3,
              textTransform: 'uppercase',
              paddingRight: theme.spacing(0.5),
              filter: `drop-shadow(0 0 0.375rem ${theme.palette.orangeRYB.main})`,
            },

            '.amount-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(2.25),
              fontWeight: 800,
              lineHeight: 1.3,
              filter: `drop-shadow(0 0 0.375rem ${theme.palette.white.main})`,
            },
          },

          '.btn-wrap': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.75),
            marginTop: theme.spacing(1),

            '.btn-grp-box': {
              width: 'fit-content',
              backgroundColor: theme.palette.cetaceanBlue.main,
              borderRadius: theme.spacing(0.5),
              display: 'flex',
              gap: theme.spacing(0.25),
              padding: theme.spacing(0.25),
            },
          },
        },

        '.race-timer-box': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(1.25),
          marginTop: theme.spacing(1.5),

          '.label-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.25),
            fontWeight: 600,
            lineHeight: 1.4,
            display: 'block',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2.5)}`,

    '.races-banner-section': {
      '.races-banner-wrap': {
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
    margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

    '.races-banner-section': {
      '.races-banner-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 1.5),

                '.race-banner-data-wrap': {
                  padding: theme.spacing(2.5, 0),
                },

                '.img-box': {
                  maxWidth: theme.spacing(10),
                },
              },
            },
          },
        },

        '.race-banner-data-wrap': {
          '.race-banner-data-box': {
            '.title-text-box': {
              '.title-text': {
                fontSize: theme.spacing(1.25),
              },

              '.amount-text': {
                fontSize: theme.spacing(1.75),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.races-banner-section': {
      '.races-banner-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 1),

                '.race-banner-data-wrap': {
                  padding: theme.spacing(1, 0),
                },

                '.img-box': {
                  maxWidth: theme.spacing(9),
                },
              },
            },
          },
        },

        '.race-banner-data-wrap': {
          '.race-banner-data-box': {
            '.title-text-box': {
              '.title-text': {
                fontSize: theme.spacing(0.875),
              },

              '.amount-text': {
                fontSize: theme.spacing(1.125),
              },
            },
          },
        },
      },
    },
  },
}));

export default RaceBanner;
