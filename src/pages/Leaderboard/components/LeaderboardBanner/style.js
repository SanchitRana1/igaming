import { Box, styled } from '@mui/material';

const LeaderboardBannerWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(3.75)}`,

  '.leaderboard-banner-section': {
    '.leaderboard-banner-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.leaderboard-banner-box': {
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
          maxWidth: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: theme.spacing(1),
          padding: theme.spacing(2, 0),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(5),
            fontWeight: 900,
            lineHeight: 1.1,
            textAlign: 'center',
          },

          '.subtitle-text': {
            border: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.5)`,
            borderRadius: theme.spacing(62.5),
            color: theme.palette.secondary.main,
            fontSize: theme.spacing(1.25),
            fontWeight: 600,
            lineHeight: 1.12,
            textAlign: 'center',
            padding: theme.spacing(0.875, 1.25),
          },

          '.brand-logo-img': {
            width: '100%',
            maxWidth: theme.spacing(7.125),
            height: 'auto',
            display: 'block',
            margin: `${theme.spacing(0)} auto`,
          },
        },

        '.how-it-works-btn-box': {
          position: 'absolute',
          top: theme.spacing(1),
          right: theme.spacing(1),
        },
        '.time-filter': {
          position: 'absolute',
          top: theme.spacing(1),
          left: theme.spacing(1),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2.5)}`,

    '.leaderboard-banner-section': {
      '.leaderboard-banner-wrap': {
        '.leaderboard-banner-box': {
          gap: theme.spacing(1),
          padding: theme.spacing(0, 3),

          '.text-box': {
            padding: theme.spacing(1.5, 0),

            '.title-text': {
              fontSize: theme.spacing(4),
            },

            '.subtitle-text': {
              fontSize: theme.spacing(1.125),
              padding: theme.spacing(0.75, 1.125),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

    '.leaderboard-banner-section': {
      '.leaderboard-banner-wrap': {
        '.leaderboard-banner-box': {
          aspectRatio: '288/191',
          gap: theme.spacing(1),
          padding: theme.spacing(0, 1.5),

          '.bg-img-box': {
            // leaderboard image to fit into the box
            backgroundSize: 'contain',
            borderRadius: theme.spacing(0.625),
          },

          '.text-box': {
            gap: theme.spacing(1),
            padding: theme.spacing(1.5, 0),

            '.title-text': {
              fontSize: theme.spacing(3),
            },

            '.subtitle-text': {
              fontSize: theme.spacing(1),
              padding: theme.spacing(0.625, 1),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.leaderboard-banner-section': {
      '.leaderboard-banner-wrap': {
        '.leaderboard-banner-box': {
          gap: theme.spacing(0.5),
          padding: theme.spacing(0, 1),

          '.text-box': {
            '.title-text': {
              fontSize: theme.spacing(2),
            },

            '.subtitle-text': {
              fontSize: theme.spacing(0.875),
              padding: theme.spacing(0.5, 0.875),
            },
          },
        },
      },
    },
  },
}));

export default LeaderboardBannerWrapper;
