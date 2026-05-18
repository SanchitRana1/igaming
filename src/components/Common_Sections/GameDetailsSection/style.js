import { Box, styled } from '@mui/material';

const GameDetailsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0, 0),
  width: 'calc(100% - var(--game-action-width))',
  marginLeft: 0,
  transition: '200ms all ease-in-out',

  '.game-details-section': {
    transition: '200ms all ease-in-out',

    '.game-details-wrap': {
      width: '100%',
      maxWidth: 'none',
      margin: 0,
      transition: '200ms all ease-in-out',

      '.game-details-box': {
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.75),
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        gap: theme.spacing(1),
        padding: theme.spacing(1.25),
        transition: '200ms all ease-in-out',

        '.game-card-box': {
          opacity: 1,
          width: '9.5rem',
          minWidth: '9.5rem',
          height: 'auto',
        },

        '.text-content-wrap': {
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1),
          transition: '200ms all ease-in-out',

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
            transition: '200ms all ease-in-out',

            '.btn-box': {
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: theme.spacing(0.5),
              transition: '200ms all ease-in-out',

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
              transition: '200ms all ease-in-out',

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
            transition: '200ms all ease-in-out',

            '.para-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
              transition: '200ms all ease-in-out',
            },

            '.edge-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
              transition: '200ms all ease-in-out',
            },
          },
        },

        '.game-name': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.125),
          fontWeight: 500,
          lineHeight: 1.4,
          textTransform: 'capitalize',
          transition: '200ms all ease-in-out',
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: theme.spacing(2.5, 0, 0),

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
    margin: theme.spacing(2, 0, 0),
    width: `calc(100% + ${theme.spacing(2)})`,
    marginLeft: theme.spacing(-1),

    '.game-details-section': {
      '.game-details-wrap': {
        '.game-details-box': {
          flexDirection: 'column',
          position: 'relative',

          '.text-content-wrap': {
            '.btn-wrap': {
              paddingRight: theme.spacing(2.125),
              position: 'static !important',

              '.collapse-btn-box': {
                top: theme.spacing(1),
                right: theme.spacing(1),
              },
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
