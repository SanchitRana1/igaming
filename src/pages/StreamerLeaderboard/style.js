import { Box, styled } from '@mui/material';

const StreamerLeaderboardWrapper = styled(Box)(({ theme }) => ({
  '.streamer-leaderboard-page-wrap': {
    margin: theme.spacing(0),

    '.streamer-leaderboard-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.streamer-leaderboard-wrap': {
        '.streamer-leaderboard-box': {
          '.text-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexDirection: 'column',
            gap: theme.spacing(0.75),

            '.title-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(2.625),
              fontWeight: 900,
              lineHeight: 1.4,
              textTransform: 'uppercase',
              textAlign: 'center',
            },

            '.para-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(1),
              fontWeight: 400,
              lineHeight: 1.5,
              textAlign: 'center',
            },
          },

          '.btn-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            gap: theme.spacing(0.5),
            marginTop: theme.spacing(2.25),
          },

          '.streamer-leaderboard-container': {
            width: '100%',
            maxWidth: theme.spacing(53.375),
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: theme.spacing(1.25),
            margin: `${theme.spacing(4)} auto ${theme.spacing(0)}`,
          },

          '.streamer-leaderboard-card': {
            width: '100%',
            maxWidth: theme.spacing(17.25),
            backgroundColor: theme.palette.oxfordBlue.main,
            border: `1px solid ${theme.palette.oxfordBlue.main}`,
            borderRadius: theme.spacing(0.625),
            padding: theme.spacing(0.75),

            '.img-box': {
              width: '100%',
              maxWidth: theme.spacing(6.25),
              aspectRatio: '100/144',
              marginInline: 'auto',

              img: {
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.MuiDivider-root': {
              width: '100%',
              borderWidth: '1px',
              borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.12)`,
              margin: theme.spacing(0.75, 0),
            },

            '.card-text-box': {
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing(0.75),

              '.name-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                textAlign: 'center',
              },

              '.wagered-box': {
                width: '100%',
                backgroundColor: theme.palette.indigo.main,
                borderRadius: theme.spacing(0.25),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                gap: theme.spacing(0.125),
                padding: theme.spacing(0.5),

                'span, .wagered-text': {
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.75),
                  fontWeight: 500,
                  lineHeight: 1.2,
                  textTransform: 'uppercase',
                  textAlign: 'center',
                },
              },

              '.reward-amount-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                textAlign: 'center',
              },
            },

            '&.winner-card': {
              border: `1px solid ${theme.palette.indigo.main}`,
              boxShadow: `inset 0 0 12px 0 ${theme.palette.indigo.main}`,
              order: '2',
              marginBottom: theme.spacing(2.5),

              '.img-box': {
                maxWidth: theme.spacing(13.563),
                aspectRatio: '217/169',
                marginTop: theme.spacing(0.75),
              },
            },

            '&:nth-child(2)': {
              order: '1',
            },

            '&:nth-child(3)': {
              order: '3',
            },
          },
        },

        '.streamer-leaderboard-table-box': {
          margin: theme.spacing(3.75, 0),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.streamer-leaderboard-page-wrap': {
      '.streamer-leaderboard-section': {
        '.streamer-leaderboard-wrap': {
          '.streamer-leaderboard-box': {
            '.btn-box': {
              marginTop: theme.spacing(1.75),
            },

            '.streamer-leaderboard-container': {
              margin: `${theme.spacing(3.5)} auto ${theme.spacing(0)}`,
            },
          },

          '.streamer-leaderboard-table-box': {
            margin: theme.spacing(2.5, 0),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.streamer-leaderboard-page-wrap': {
      '.streamer-leaderboard-section': {
        '.streamer-leaderboard-wrap': {
          '.streamer-leaderboard-box': {
            '.text-box': {
              '.title-text': {
                fontSize: theme.spacing(2),
              },

              '.para-text': {
                fontSize: theme.spacing(0.875),
              },
            },

            '.btn-box': {
              marginTop: theme.spacing(1.5),
            },

            '.streamer-leaderboard-container': {
              gap: `clamp(${theme.spacing(0.5)}, 1.04dvw, ${theme.spacing(1.25)})`,
              margin: `${theme.spacing(2)} auto ${theme.spacing(0)}`,
            },

            '.streamer-leaderboard-card': {
              padding: `clamp(${theme.spacing(0.5)}, 0.625dvw, ${theme.spacing(0.75)})`,

              '.img-box': {
                maxWidth: `clamp(${theme.spacing(3.5)}, 5.21dvw, ${theme.spacing(6.25)})`,
              },

              '.MuiDivider-root': {
                marginBlock: `clamp(${theme.spacing(0.5)}, 0.625dvw, ${theme.spacing(0.75)})`,
              },

              '.card-text-box': {
                gap: `clamp(${theme.spacing(0.5)}, 0.625dvw, ${theme.spacing(0.75)})`,

                '.name-text': {
                  fontSize: `clamp(${theme.spacing(0.75)}, 0.73dvw, ${theme.spacing(0.875)})`,
                },

                '.wagered-box': {
                  padding: `clamp(${theme.spacing(0.25)}, 0.42dvw, ${theme.spacing(0.5)})`,

                  'span, .wagered-text': {
                    fontSize: `clamp(${theme.spacing(0.625)}, 0.625dvw, ${theme.spacing(0.75)})`,
                  },
                },

                '.reward-amount-text': {
                  fontSize: `clamp(${theme.spacing(0.75)}, 0.73dvw, ${theme.spacing(0.875)})`,
                },
              },

              '&.winner-card': {
                marginBottom: `clamp(${theme.spacing(1.5)}, 2.08dvw, ${theme.spacing(2.5)})`,

                '.img-box': {
                  maxWidth: `clamp(${theme.spacing(6.25)}, 11.30dvw, ${theme.spacing(13.563)})`,
                  marginTop: `clamp(${theme.spacing(0.5)}, 0.625dvw, ${theme.spacing(0.75)})`,
                },
              },
            },
          },

          '.streamer-leaderboard-table-box': {
            margin: theme.spacing(2, 0),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.streamer-leaderboard-page-wrap': {
      '.streamer-leaderboard-section': {
        '.streamer-leaderboard-wrap': {
          '.streamer-leaderboard-box': {
            '.text-box': {
              '.title-text': {
                fontSize: theme.spacing(1.25),
              },
            },

            '.btn-box': {
              marginTop: theme.spacing(1.25),
            },

            '.streamer-leaderboard-container': {
              margin: `${theme.spacing(1.5)} auto ${theme.spacing(0)}`,
            },
          },

          '.streamer-leaderboard-table-box': {
            margin: theme.spacing(1, 0),
          },
        },
      },
    },
  },
}));

export default StreamerLeaderboardWrapper;
