import { Box, styled } from '@mui/material';

const GameDetailsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.game-details-section': {
    '.game-details-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.game-details-box': {
        '--game-details-column': '12',
        '--game-details-row': 'auto auto',
        '--game-details-gap': theme.spacing(1),
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.75),
        display: 'grid',
        gridTemplateColumns: 'repeat(var(--game-details-column), 1fr)',
        gridTemplateRows: 'var(--game-details-row)',
        gap: 'var(--game-details-gap)',
        padding: theme.spacing(1.25),
        transition: '200ms all ease-in-out',

        '.game-card-box': {
          gridColumn: 'span 2 / span 2',
          gridRow: 'span 2 / span 2',
        },

        '.btn-wrap': {
          height: 'fit-content',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: theme.spacing(0.75),
          gridColumn: 'span 10 / span 10',
          gridColumnStart: '3',
          gridRowStart: '1',
          gridRowEnd: '2',
          paddingRight: theme.spacing(3),
          position: 'relative',

          '.btn-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: theme.spacing(0.5),
          },

          '.collapse-btn-box': {
            position: 'absolute',
            top: theme.spacing(0),
            right: theme.spacing(0),

            button: {
              svg: {
                width: `${theme.spacing(0.75)} !important`,
                height: `${theme.spacing(0.75)} !important`,
              },
            },
          },
        },

        '.text-box': {
          gridColumn: 'span 10 / span 10',
          gridColumnStart: '3',
          gridRowStart: '2',

          '.para-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            marginBottom: theme.spacing(0.75),
          },
        },

        '.game-name': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '&.game-details-box-close': {
          '.game-card-box, .text-box': {
            display: 'none',
          },

          '.btn-wrap': {
            gridColumn: 'span 12 / span 12',
            gridRow: 'span 2 / span 2',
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
          '.btn-wrap': {
            paddingRight: theme.spacing(2.5),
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
