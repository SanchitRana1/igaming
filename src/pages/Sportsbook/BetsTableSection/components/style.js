import { Box, styled } from '@mui/material';

const BetDetailModalWrapper = styled(Box)(({ theme }) => ({
  '.bet-detail-wrap': {
    background: 'url(../../../../../../../public/assets/images/stock-images/cms-bg-heading-img.webp)',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    padding: theme.spacing(1),
    margin: theme.spacing(-1.25, -1.25, 1),

    '.bet-detail-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      gap: theme.spacing(0.75),

      '.MuiAvatar-root': {
        width: theme.spacing(2.5),
        height: theme.spacing(2.5),
        backgroundColor: theme.palette.secondary.main,
      },

      '.text-box': {
        '.username-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'flex-start',
          cursor: 'pointer',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          marginBottom: theme.spacing(0.25),
        },

        '.date-time-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
          display: 'block',
        },
      },
    },

    '.bet-statistics-box': {
      width: '100%',
      backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.3)`,
      borderRadius: theme.spacing(0.5),
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      padding: theme.spacing(1),

      '.text-box': {
        flexGrow: '1',

        '.label-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          lineHeight: 1.4,
          display: 'block',
          marginBottom: theme.spacing(0.25),
        },

        '.text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),

          'svg, img': {
            width: theme.spacing(1),
            height: theme.spacing(1),
          },

          svg: {
            fill: theme.palette.white.main,
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },
    },
  },

  '.bet-slip-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    borderRadius: theme.spacing(0.5, 0.5, 0, 0),
    filter: `drop-shadow(0 4px 4px 0 rgba(${theme.palette.black.mainOpacity}, 0.15))`,
    overflow: 'unset',
    margin: theme.spacing(0),
    position: 'relative',
    transition: '200ms all ease-in-out',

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

      '.currency-name-box': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: theme.spacing(1.25),
        backgroundColor: theme.palette.secondary.light,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.25, 0.5),

        '.currency-label': {
          color: theme.palette.oxfordBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 600,
          lineHeight: 1,
          textTransform: 'uppercase',
          animation: 'none',
        },
      },
    },

    '.card-body': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,

      '.card-body-inner': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        padding: theme.spacing(1),
        position: 'relative',

        '&::before': {
          content: "''",
          width: '100%',
          height: theme.spacing(0.188),
          background: `radial-gradient(circle, ${theme.palette.oxfordBlue.main}, ${theme.palette.oxfordBlue.main} 50%, ${theme.palette.tertiary.main} 50%, ${theme.palette.tertiary.main} 100%) 1px -6px / .7rem .7rem repeat-x`,
          position: 'absolute',
          top: theme.spacing(0),
          left: theme.spacing(0),
          transition: '200ms all ease-in-out',
        },

        '&::after': {
          content: "''",
          width: '100%',
          height: theme.spacing(0.375),
          background: `radial-gradient(circle, ${theme.palette.oxfordBlue.main}, ${theme.palette.oxfordBlue.main} 50%, ${theme.palette.tertiary.main} 50%, ${theme.palette.tertiary.main} 100%) 1px 1px/.7rem .7rem repeat-x`,
          position: 'absolute',
          left: theme.spacing(0),
          bottom: theme.spacing(0),
          transition: '200ms all ease-in-out',
        },

        '&:first-of-type': {
          '&::before': {
            display: 'none',
          },
        },

        '&:last-of-type': {
          '&::after': {
            display: 'none',
          },
        },

        '.teams-text-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: theme.spacing(0.375),
        },

        '.teams-name-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          gap: theme.spacing(0.5),
          marginBottom: theme.spacing(0.75),

          span: {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
          },

          'svg, img': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            marginTop: theme.spacing(0.125),
          },

          svg: {
            fill: theme.palette.white.main,
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },

        '.label-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          display: 'block',
          marginBottom: theme.spacing(0.25),
        },

        '.date-time-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          display: 'block',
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
        },
      },
    },

    '.cashout-list-text-wrap': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderTop: `2px dashed ${theme.palette.oxfordBlue.main}`,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.375),
      padding: theme.spacing(1),
      position: 'relative',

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

      '.text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.375),

        '.text-left': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.2,
          textAlign: 'left',
          display: 'block',
        },

        '.text-right': {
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

          '&.text-highlight': {
            color: theme.palette.secondary.main,
          },
        },
      },

      '.currency-name-box': {
        width: 'auto',
        color: theme.palette.warning.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },
    },
  },

  '.bottom-btn-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing(1),
  },
}));

export default BetDetailModalWrapper;
