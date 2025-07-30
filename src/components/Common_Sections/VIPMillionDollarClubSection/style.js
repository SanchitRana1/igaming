import { Box, styled } from '@mui/material';

const VIPMillionDollarClubWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-million-dollar-club-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.vip-million-dollar-club-wrap': {
      '.landing-simple-banner-wrapper': {
        margin: theme.spacing(0),

        '.landing-simple-banner-section': {
          '.landing-simple-banner-wrap': {
            '.landing-simple-banner-box': {
              gap: theme.spacing(0),
              padding: theme.spacing(0, 2.875),

              '.bg-img-box': {
                height: '100%',
                backgroundPosition: 'right center',
              },

              '.text-box': {
                maxWidth: theme.spacing(31),
                padding: theme.spacing(2, 0),

                '.title-text': {
                  background: `linear-gradient(${theme.palette.sunglow.main}, ${theme.palette.orangeRYB.main})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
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
                maxWidth: theme.spacing(40),
                margin: `${theme.spacing(1.5)} auto}`,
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
    margin: `${theme.spacing(2, 0)}`,

    '.vip-million-dollar-club-section': {
      '.vip-million-dollar-club-wrap': {
        '.landing-simple-banner-wrapper': {
          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 1.5),

                '.text-box': {
                  padding: theme.spacing(2, 0),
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
    '.vip-million-dollar-club-section': {
      '.vip-million-dollar-club-wrap': {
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

export default VIPMillionDollarClubWrapper;
