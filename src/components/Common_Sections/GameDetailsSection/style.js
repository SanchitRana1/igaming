import { Box, styled } from '@mui/material';

const GameDetailsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.game-details-section': {
    '.game-details-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.game-details-box': {
        '--game-card-width': theme.spacing(9.5),
        '--content-gap': theme.spacing(1),
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.75),
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        gap: 'var(--content-gap)',
        padding: theme.spacing(1.25),
        transition: '200ms all ease-in-out',

        '.game-card-box': {
          width: 'var(--game-card-width)',
          maxWidth: 'var(--game-card-width)',
        },

        '.text-content-wrap': {
          width: 'calc(100% - var(--game-card-width) - var(--content-gap))',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1),

          '.btn-wrap': {
            width: '100%',
            minHeight: theme.spacing(1.625),
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: theme.spacing(0.75),
            paddingRight: theme.spacing(2.125),
            position: 'relative',

            '.btn-box': {
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: theme.spacing(0.5),

              '.base-btn': {
                minHeight: `${theme.spacing(1.625)} !important`,
                fontSize: `${theme.spacing(0.75)} !important`,
                padding: `${theme.spacing(0.25, 0.75)} !important`,
              },
            },

            '.collapse-btn-box': {
              position: 'absolute',
              top: theme.spacing(0),
              right: theme.spacing(0),

              button: {
                width: `${theme.spacing(1.625)} !important`,
                minWidth: `${theme.spacing(1.625)} !important`,
                height: `${theme.spacing(1.625)} !important`,
                padding: `${theme.spacing(0.25)} !important`,

                svg: {
                  width: `${theme.spacing(0.625)} !important`,
                  height: `${theme.spacing(0.625)} !important`,
                },
              },
            },
          },

          '.text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.75),

            '.para-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },

            '.edge-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },
        },

        '.game-name': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.125),
          fontWeight: 500,
          lineHeight: 1.4,
          textTransform: 'capitalize',
        },

        '&.game-details-box-close': {
          '.game-card-box, .text-content-wrap .text-box': {
            display: 'none',
          },

          '.text-content-wrap': {
            width: '100%',
            
            '.btn-wrap': {
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 2 / span 2',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: theme.spacing(2.5, 0),

    '.game-details-section': {
      '.game-details-wrap': {
        '.game-details-box': {
          padding: theme.spacing(1),

          '.game-name': {
            fontSize: theme.spacing(1.125),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: theme.spacing(2, 0),

    '.game-details-section': {
      '.game-details-wrap': {
        '.game-details-box': {
          flexDirection: 'column',
          position: 'relative',

          '.text-content-wrap': {
            width: '100%',

            '.btn-wrap': {
              paddingRight: theme.spacing(2.125),
              position: 'static !important',

              '.collapse-btn-box': {
                top: theme.spacing(1),
                right: theme.spacing(1),
              }
            },
          },

          '.game-name': {
            fontSize: theme.spacing(1),
          },
        },
      },
    },
  },
}));

export default GameDetailsWrapper;
