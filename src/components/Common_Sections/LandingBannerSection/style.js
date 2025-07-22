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

        '.user-ranking-wrap': {
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/assets/images/stock-images/vip-banner-bg-img-01.webp)',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'left center',
          border: `1px solid ${theme.palette.policeBlue.main}`,
          borderRadius: theme.spacing(1),
          padding: theme.spacing(0, 2.875),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.landing-banner-section': {
      '.landing-banner-wrap': {
        '.landing-banner-box': {
          '.user-ranking-wrap': {
            padding: theme.spacing(0, 2),
          },
        },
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

          '.user-ranking-wrap': {
            padding: theme.spacing(0, 1.5),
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

          '.user-ranking-wrap': {
            padding: theme.spacing(0, 1),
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
