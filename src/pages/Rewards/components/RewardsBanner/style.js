import { Box, styled } from '@mui/material';

const RewardsBannerWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(3.75)}`,

  '.rewards-banner-section': {
    '.rewards-banner-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,
      cursor: 'pointer',
      '.rewards-banner-box': {
        width: '100%',
        aspectRatio: '1220/300',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: theme.spacing(2),
        overflow: 'hidden',
        padding: theme.spacing(0, 4),
        position: 'relative',

        '.bg-img-box': {
          width: '100%',
          height: '100%',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: theme.spacing(1),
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
          alignItems: 'center',
          flexDirection: 'column',
          gap: theme.spacing(1),
          padding: theme.spacing(2, 0),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(2.25),
            fontWeight: 600,
            lineHeight: 1.3,
            textAlign: 'center',
          },

          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            textAlign: 'center',
          },

          button: {
            marginTop: theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2.5)}`,

    '.rewards-banner-section': {
      '.rewards-banner-wrap': {
        '.rewards-banner-box': {
          gap: theme.spacing(1),
          padding: theme.spacing(0, 3),

          '.text-box': {
            maxWidth: theme.spacing(35),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

    '.rewards-banner-section': {
      '.rewards-banner-wrap': {
        '.rewards-banner-box': {
          aspectRatio: '16/9',
          gap: theme.spacing(1),
          padding: theme.spacing(0, 1.5),

          '.bg-img-box': {
            borderRadius: theme.spacing(0.625),
          },

          '.text-box': {
            maxWidth: theme.spacing(30),
            gap: theme.spacing(1),
            padding: theme.spacing(2.5, 0, 1.5),

            '.title-text': {
              fontSize: theme.spacing(1.75),
            },

            '.para-text': {
              fontSize: theme.spacing(0.875),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.rewards-banner-section': {
      '.rewards-banner-wrap': {
        '.rewards-banner-box': {
          gap: theme.spacing(0.5),
          padding: theme.spacing(0, 1, 0, 1.5),

          '.text-box': {
            gap: theme.spacing(0.75),
            padding: theme.spacing(2, 0, 1),

            '.title-text': {
              fontSize: theme.spacing(1.125),
            },
          },
        },
      },
    },
  },
}));

export default RewardsBannerWrapper;
