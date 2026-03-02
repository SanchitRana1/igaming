import { Box, styled } from '@mui/material';

const LandingSimpleBannerWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75, 0)}`,

  '.landing-simple-banner-section': {
    '.landing-simple-banner-wrap': {
      width: '100%',

      '.landing-simple-banner-box': {
        '--banner-border-radius': theme.spacing(1),
        maxHeight: theme.spacing(21.875),
        borderRadius: 'var(--banner-border-radius)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(2),
        overflow: 'hidden',
        padding: theme.spacing(0, 7.375),
        position: 'relative',

        '.bg-img-box': {
          width: '100%',
          height: '100%',
          // height: `calc(100% - ${theme.spacing(2.5)})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 'var(--banner-border-radius)',
          zIndex: -1,
          position: 'absolute',
          left: theme.spacing(0),
          bottom: theme.spacing(0),
        },

        '.bg-mobile-img-box': {
          width: '100%',
          height: '100%',
          // height: `calc(100% - ${theme.spacing(2.5)})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'contain',
          // backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: 'var(--banner-border-radius)',
          zIndex: -1,
          position: 'absolute',
          left: theme.spacing(0),
          bottom: theme.spacing(0),
        },

        '.text-box': {
          width: '100%',
          maxWidth: theme.spacing(40),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1.25),
          zIndex: 1,
          padding: theme.spacing(4.5, 0, 2),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(2.25),
            fontWeight: 600,
            lineHeight: 1.3,
            textShadow: `0 0 10px rgba(${theme.palette.black.mainOpacity}, 0.5)`,
          },

          '.subtitle-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.25),
            fontWeight: 400,
            lineHeight: 1.4,
            textShadow: `0 0 10px rgba(${theme.palette.black.mainOpacity}, 0.5)`,
          },

          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            textShadow: `0 0 10px rgba(${theme.palette.black.mainOpacity}, 0.5)`,
          },

          button: {
            marginTop: theme.spacing(0.25),
          },
        },

        '.statistics-wrap': {
          width: '100%',
          backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.3)`,
          borderRadius: theme.spacing(0.75),
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(1),
          padding: theme.spacing(0.75, 1.25),

          '.statistics-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.25),

            '.statistics-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(1.25),
              fontWeight: 600,
              lineHeight: 1.4,
            },

            '.statistics-label-text': {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },
        },

        '.img-box': {
          width: '100%',
          maxWidth: theme.spacing(18.5),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: `auto auto ${theme.spacing(0)}`,
          position: 'relative',

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },

          '.bg-circle': {
            width: '130%',
            aspectRatio: '1/1',
            borderRadius: '100%',
            zIndex: -1,
            filter: 'blur(50px)',
            position: 'absolute',
            left: '50%',
            bottom: '-30%',
            transform: 'translateX(-50%)',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.landing-simple-banner-section': {
      '.landing-simple-banner-wrap': {
        '.landing-simple-banner-box': {
          gap: theme.spacing(1),
          padding: theme.spacing(0, 2),

          '.bg-img-box': {
            // height: `calc(100% - ${theme.spacing(2)})`,
          },

          '.img-box': {
            maxWidth: theme.spacing(14),

            '.bg-circle': {
              width: '120%',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.landing-simple-banner-section': {
      '.landing-simple-banner-wrap': {
        '.landing-simple-banner-box': {
          gap: theme.spacing(1),
          padding: theme.spacing(0, 1.5),

          '.bg-img-box': {
            // height: `calc(100% - ${theme.spacing(1.5)})`,
            borderRadius: theme.spacing(0.625),
          },

          '.bg-mobile-img-box': {
            borderRadius: theme.spacing(0.625),
          },

          '.text-box': {
            maxWidth: theme.spacing(30),
            gap: theme.spacing(1),
            padding: theme.spacing(2.5, 0, 1.5),

            '.title-text': {
              fontSize: theme.spacing(1.75),
            },

            '.subtitle-text': {
              fontSize: theme.spacing(0.875),
            },

            button: {
              marginTop: theme.spacing(0),
            },
          },

          '.img-box': {
            maxWidth: theme.spacing(10),

            '.bg-circle': {
              width: '110%',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.landing-simple-banner-section': {
      '.landing-simple-banner-wrap': {
        '.landing-simple-banner-box': {
          gap: theme.spacing(0.5),
          padding: theme.spacing(0, 1, 0, 1.5),

          '.bg-img-box': {
            // height: `calc(100% - ${theme.spacing(1.25)})`,
          },

          '.text-box': {
            gap: theme.spacing(0.75),
            padding: theme.spacing(2, 0, 1),

            '.title-text': {
              fontSize: theme.spacing(1.25),
            },
          },

          '.statistics-wrap': {
            gap: theme.spacing(0.75),
            padding: theme.spacing(0.75, 1),

            '.statistics-box': {
              '.statistics-text': {
                fontSize: theme.spacing(1),
              },

              '.statistics-label-text': {
                fontSize: theme.spacing(0.75),
              },
            },
          },

          '.img-box': {
            maxWidth: theme.spacing(9),

            '.bg-circle': {
              width: '90%',
            },
          },
        },
      },
    },
  },
}));

export default LandingSimpleBannerWrapper;
