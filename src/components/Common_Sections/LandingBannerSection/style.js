import { Box, styled } from '@mui/material';

const LandingBannerWrapper = styled(Box)(({ theme }) => ({
  '.landing-banner-section': {
    marginTop: theme.spacing(-1.25),

    '.landing-banner-wrap': {
      width: '100%',
      backgroundImage: "url('../../../../assets/images/stock-images/landing-banner-bg-img.webp')",
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'bottom left',
      padding: theme.spacing(1.25, 0),

      '.landing-banner-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(2),
        margin: `${theme.spacing(0)} auto`,

        '.text-box': {
          width: '100%',
          maxWidth: theme.spacing(32.875),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1.25),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: `clamp(${theme.spacing(1.75)}, 2.5vw, ${theme.spacing(3)})`,
            fontWeight: 600,
            lineHeight: 1.3,
          },
        },

        '.ranking-progress-card-wrapper': {
          '.ranking-progress-card': {
            boxShadow: `0px 0px 86.9px 0px rgba(${theme.palette.primary.mainOpacity}, 0.5)`,
          },
        },

        '.card-wrap': {
          width: '100%',
          maxWidth: theme.spacing(40),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(2),

          '.card': {
            backgroundColor: theme.palette.indigoRainbow.main,
            borderRadius: theme.spacing(1),
            overflow: 'hidden',
            cursor: 'pointer',
            transition: '200ms all ease-in-out',
            animation: 'float 4000ms ease-in-out infinite',
            // commented_sports
            '&.disabled': {
              // keep pointer events enabled so tooltip hover still works,
              // but we remove the onClick handler in the component to prevent navigation
              cursor: 'default',
              opacity: 0.55,
              pointerEvents: 'auto',
              animation: 'none',
              transform: 'none',

              '&:hover': {
                transform: 'none',
              },
            },

            '&:nth-child(odd)': {
              background: `linear-gradient(${theme.palette.primary.main}, transparent)`,
              animationDelay: '-2000ms',
            },

            '&:nth-child(even)': {
              background: `linear-gradient(${theme.palette.secondary.main}, transparent)`,
            },

            '.img-box': {
              width: '100%',
              borderRadius: theme.spacing(1, 1, 0, 0),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              overflow: 'hidden',
              padding: theme.spacing(0.25, 0.25, 0),

              img: {
                width: '100%',
                maxWidth: '100%',
                height: 'auto',
                borderRadius: theme.spacing(0.75, 0.75, 0, 0),
                transition: '200ms all ease-in-out',
              },
            },

            '.card-text-box': {
              backgroundColor: theme.palette.indigoRainbow.main,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: theme.spacing(0.5),
              padding: theme.spacing(0.625),

              svg: {
                width: theme.spacing(1.25),
                height: theme.spacing(1.25),
                fill: theme.palette.white.main,
              },

              '.text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(1.125),
                fontWeight: 600,
                lineHeight: 1,
              },
            },

            '&:hover': {
              transform: `translateY(${theme.spacing(-0.375)})`,

              '.img-box': {
                img: {
                  transform: 'scale(1.05)',
                },
              },
            },

            '@keyframes float': {
              '0%, 100%': {
                transform: `translateY(${theme.spacing(0)})`,
              },

              '50%': {
                transform: `translateY(${theme.spacing(-0.625)})`,
              },
            },
          },
        },

        '.social-signup-wrap': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.5),

          '.label-text': {
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
          },

          '.social-signup-box': {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: theme.spacing(0.375),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.landing-banner-section': {
      '.landing-banner-wrap': {
        '.landing-banner-box': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.landing-banner-section': {
      '.landing-banner-wrap': {
        padding: theme.spacing(1, 0),

        '.landing-banner-box': {
          '.text-box': {
            gap: theme.spacing(1),
          },

          '.card-wrap': {
            gap: theme.spacing(1.5),

            '.card': {
              borderRadius: theme.spacing(0.625),

              '.img-box': {
                borderRadius: theme.spacing(0.625, 0.625, 0, 0),
                padding: theme.spacing(0.125, 0.125, 0),

                img: {
                  borderRadius: theme.spacing(0.5, 0.5, 0, 0),
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.landing-banner-section': {
      '.landing-banner-wrap': {
        '.landing-banner-box': {
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',

          '.text-box': {
            maxWidth: 'unset',
          },

          '.ranking-progress-card-wrapper': {
            maxWidth: '100%',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.landing-banner-section': {
      '.landing-banner-wrap': {
        '.landing-banner-box': {
          '.card-wrap': {
            '.card': {
              borderRadius: theme.spacing(0.5),

              '.img-box': {
                borderRadius: theme.spacing(0.5, 0.5, 0, 0),

                img: {
                  borderRadius: theme.spacing(0.375, 0.375, 0, 0),
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default LandingBannerWrapper;
