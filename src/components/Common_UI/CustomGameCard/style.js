import { Box, styled } from '@mui/material';

const GameCardWrapper = styled(Box)(({ theme }) => ({
  '&.game-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    borderRadius: theme.spacing(0.375),
    overflow: 'hidden',
    cursor: 'pointer',
    margin: theme.spacing(0),
    position: 'relative',
    transition: '300ms all ease-in-out',

    '.game-img-box': {
      width: '100%',
      aspectRatio: '154/208',
      lineHeight: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        transition: '300ms all ease-in-out',
      },

      '.game-rank-box': {
        width: 'fit-content',
        backgroundColor: theme.palette.indigoRainbow.main,
        borderRadius: theme.spacing(0, 0.25, 0.25, 0),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing(0.375, 0.5),
        position: 'absolute',
        top: theme.spacing(1.25),
        left: theme.spacing(0),

        '.game-rank-number': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textAlign: 'center',
        },
      },
    },

    '.game-card-overlay': {
      width: '100%',
      height: '100%',
      // background: `rgba(${theme.palette.black.mainOpacity}, 0.75)`,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      opacity: 0,
      position: 'absolute',
      inset: theme.spacing(0),
      transition: '300ms all ease-in-out',

      '.favourite-btn': {
        width: `${theme.spacing(2)} !important`,
        minWidth: `${theme.spacing(2)} !important`,
        height: `${theme.spacing(2)} !important`,
        padding: `${theme.spacing(0.25)} !important`,
        position: 'absolute !important',
        top: theme.spacing(0.25),
        left: theme.spacing(0.25),

        '&.is-favourite': {
          svg: {
            fill: `${theme.palette.danger.main} !important`,
          },

          '&:hover': {
            backgroundColor: `rgba(${theme.palette.danger.mainOpacity}, 0.2) !important`,
          },
        },
      },

      '.play-btn': {
        width: `${theme.spacing(5)} !important`,
        minWidth: `${theme.spacing(5)} !important`,
        height: `${theme.spacing(5)} !important`,
        background: `rgba(${theme.palette.black.mainOpacity}, 0.5) !important`,
        opacity: 0,
        position: 'absolute !important',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(0)',

        svg: {
          width: '100% !important',
          height: '100% !important',
        },

        '&:hover:not(:disabled)': {
          transform: 'scale(1) translate(-50%, -50%) !important',
        },

        '&:active:not(:disabled)': {
          transform: 'scale(1) translate(-50%, -50%) !important',
        },
      },
    },

    [theme.breakpoints.down('md')]: {
      '.game-card-overlay': {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 1,
        position: 'absolute',
        inset: theme.spacing(0),
        transition: '300ms all ease-in-out',

        '.favourite-btn': {
          width: `${theme.spacing(2)} !important`,
          minWidth: `${theme.spacing(2)} !important`,
          height: `${theme.spacing(2)} !important`,
          padding: `${theme.spacing(0.25)} !important`,
          position: 'absolute !important',
          top: theme.spacing(0.25),
          left: theme.spacing(0.25),

          '&.is-favourite': {
            svg: {
              fill: `${theme.palette.danger.main} !important`,
            },
          },
        },
      },
    },
    // changes here
    // '&:hover': {
    //   transform: `translateY(${theme.spacing(-0.75)})`,

    //   '.game-img-box': {
    //     img: {
    //       // transform: 'scale(1.15)',
    //     },
    //   },

    //   '.game-card-overlay': {
    //     opacity: 1,

    //     '.play-btn': {
    //       opacity: 1,
    //       transform: 'translate(-50%, -50%) scale(1)',
    //       transition: '1000ms all ease-in-out',
    //     },
    //   },
    // },

    '@media (hover: hover) and (pointer: fine)': {
      '&:hover': {
        transform: `translateY(${theme.spacing(-0.75)})`,

        '.game-card-overlay': {
          opacity: 1,

          '.play-btn': {
            opacity: 1,
            transform: 'translate(-50%, -50%) scale(1)',
            transition: '1000ms all ease-in-out',
          },
        },
      },
    },

    '@media (pointer: coarse)': {
      /* All touch devices: iPhone, iPad, Android */
      '.game-card-overlay': {
        opacity: '1 !important',
      },

      '.play-btn': {
        opacity: '1 !important',
        transform: 'translate(-50%, -50%) scale(1) !important',
      },

      '&:hover': {
        /* Disable hover animation on touch devices */
        transform: 'none !important;',
      },
    },

    [theme.breakpoints.down('md')]: {
      '.game-card-overlay': {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 1,
        position: 'absolute',
        inset: theme.spacing(0),
        transition: '300ms all ease-in-out',

        '.favourite-btn': {
          width: `${theme.spacing(2)} !important`,
          minWidth: `${theme.spacing(2)} !important`,
          height: `${theme.spacing(2)} !important`,
          padding: `${theme.spacing(0.25)} !important`,
          position: 'absolute !important',
          top: theme.spacing(0.25),
          left: theme.spacing(0.25),

          '&.is-favourite': {
            svg: {
              fill: `${theme.palette.danger.main} !important`,
            },
          },
        },
      },
    },
  },
}));

export default GameCardWrapper;
