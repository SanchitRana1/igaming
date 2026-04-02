import { Box, styled } from '@mui/material';

const BetSlipCardWrapper = styled(Box)(({ theme }) => ({
  '&.bet-slip-card-wrapper': {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.75),
    position: 'relative',
    transition: '200ms all ease-in-out',

    '.bet-slip-card': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.5, 0.5, 0, 0),
      filter: `drop-shadow(0 4px 4px 0 rgba(${theme.palette.black.mainOpacity}, 0.15))`,
      margin: theme.spacing(0),
      position: 'relative',
      transition: '200ms all ease-in-out',

      '&::after': {
        content: "''",
        width: '100%',
        height: theme.spacing(0.375),
        backgroundColor: theme.palette.tertiary.main,
        background: `radial-gradient(circle, transparent, transparent 50%, ${theme.palette.tertiary.main} 50%, ${theme.palette.tertiary.main} 100%) 3px 1px/.625rem .625rem repeat-x`,
        position: 'absolute',
        left: theme.spacing(0),
        bottom: theme.spacing(-0.25),
        transition: '200ms all ease-in-out',
      },

      '.card-header': {
        width: '100%',
        backgroundColor: theme.palette.metallicBlue.main,
        borderBottom: `1px solid ${theme.palette.darkElectricBlue.main}`,
        borderRadius: 'inherit',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        padding: theme.spacing(0.5, 0.75),

        '.sport-icon': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          objectFit: 'contain',
          objectPosition: 'center',
          flexShrink: 0,
        },

        '.live-label': {
          width: 'fit-content',
          minHeight: theme.spacing(1.25),
          backgroundColor: theme.palette.danger.light,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          padding: theme.spacing(0.25, 0.375),
          animation: 'liveLabelBlink 3000ms linear infinite',

          '@keyframes liveLabelBlink': {
            '0%, 100%': {
              backgroundColor: theme.palette.danger.light,
            },

            '33.333%': {
              backgroundColor: theme.palette.danger.main,
            },

            '66.666%': {
              backgroundColor: theme.palette.danger.dark,
            },
          },
        },

        '.heading-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        },

        '.close-btn': {
          width: `${theme.spacing(1.5)} !important`,
          minWidth: `${theme.spacing(1.5)} !important`,
          height: `${theme.spacing(1.5)} !important`,
          padding: `${theme.spacing(0.375)} !important`,

          svg: {
            width: `${theme.spacing(0.625)} !important`,
            height: `${theme.spacing(0.625)} !important`,
          },
        },
      },

      '.card-body': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        padding: theme.spacing(0.75),

        '.label-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          display: 'block',
          marginBottom: theme.spacing(0.25),
        },

        '.winner-team-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.375),

          '.winner-team-name': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            textAlign: 'left',
            textTransform: 'capitalize',
          },

          '.winner-team-odd-text': {
            color: theme.palette.secondary.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            textAlign: 'right',
          },
          '.suspended-text': {
            color: theme.palette.danger.light,
          },
        },

        '.bet-input-box': {
          padding: theme.spacing(0),
        },
      },
    },

    '.bet-input-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      padding: theme.spacing(0, 0.75, 0.75),
      transition: '200ms all ease-in-out',

      '.custom-input-field-box': {
        width: '100%',
        maxWidth: theme.spacing(9.75),
        marginBottom: theme.spacing(0),

        '.MuiFormControl-root.custom-text-field': {
          '.MuiInputBase-root': {
            backgroundColor: theme.palette.cetaceanBlue.main,

            '&:hover': {
              backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25)`,
            },

            '&.Mui-focused': {
              backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25)`,
            },
          },
        },
      },

      '.estimated-payout-box': {
        '.sub-label-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 4500,
          lineHeight: 1.4,
          textAlign: 'right',
          display: 'block',
          marginBottom: theme.spacing(0.125),
        },

        '.estimated-payout-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.2,
          textAlign: 'right',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: theme.spacing(0.375),

          img: {
            width: theme.spacing(1),
            height: theme.spacing(1),
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },
    },

    '.empty-bet-slip-card, .bet-placed-card': {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(1),

      '.img-box': {
        width: theme.spacing(6),
        height: theme.spacing(6),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 'auto',

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center',
          opacity: 0.65,
          filter:
            'brightness(0) saturate(100%) invert(74%) sepia(18%) saturate(4426%) hue-rotate(187deg) brightness(97%) contrast(80%)',
        },

        '.lottie-animation-box': {
          pointerEvents: 'none',
          transform: `scale(2.3) translateY(${theme.spacing(0.125)})`,

          svg: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            opacity: 0.65,
            filter:
              'brightness(0) saturate(100%) invert(74%) sepia(18%) saturate(4426%) hue-rotate(187deg) brightness(97%) contrast(80%)',
          },
        },
      },

      '.text': {
        color: theme.palette.vistaBlue.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
      },
    },

    '.empty-bet-slip-card': {
      margin: 'auto !important',
    },

    '&.multiple-bets': {
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.5, 0.5, 0, 0),
      gap: theme.spacing(0),
      filter: `drop-shadow(0 4px 4px 0 rgba(${theme.palette.black.mainOpacity}, 0.15))`,
      margin: theme.spacing(0),
      transition: '200ms all ease-in-out',

      '&::after': {
        content: "''",
        width: '100%',
        height: theme.spacing(0.375),
        backgroundColor: theme.palette.tertiary.main,
        background: `radial-gradient(circle, transparent, transparent 50%, ${theme.palette.tertiary.main} 50%, ${theme.palette.tertiary.main} 100%) 3px 1px/.625rem .625rem repeat-x`,
        position: 'absolute',
        left: theme.spacing(0),
        bottom: theme.spacing(-0.25),
        transition: '200ms all ease-in-out',
      },

      '.bet-slip-card': {
        '&::before': {
          display: 'none',
        },
      },
    },
  },
}));

export default BetSlipCardWrapper;
