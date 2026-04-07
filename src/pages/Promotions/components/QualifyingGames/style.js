import { Box, styled } from '@mui/material';

const QualifyingGamesWrapper = styled(Box)(({ theme }) => ({
  '&.qualifying-games-wrapper': {
    margin: theme.spacing(1.25, 0),

    '.heading-wrap': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),

      '.heading-text-box': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        cursor: 'pointer',

        '.icon-box': {
          width: theme.spacing(1.5),
          minWidth: theme.spacing(1.5),
          height: theme.spacing(1.5),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          svg: {
            width: 'inherit',
            height: 'inherit',
            fill: theme.palette.vistaBlue.main,
            transition: '200ms all ease-in-out',
          },

          img: {
            width: 'inherit',
            height: 'inherit',
            objectFit: 'contain',
            objectPosition: 'center',
            filter:
              'brightness(0) saturate(100%) invert(70%) sepia(7%) saturate(4004%) hue-rotate(188deg) brightness(94%) contrast(85%);',
            transition: '200ms all ease-in-out',
          },
        },

        '.heading-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
          transition: '200ms all ease-in-out',
        },

        '&:hover': {
          '.icon-box': {
            svg: {
              fill: theme.palette.secondary.main,
            },

            // img: {
            //   // filter:
            //   //   'brightness(0) saturate(100%) invert(96%) sepia(6%) saturate(2756%) hue-rotate(66deg) brightness(97%) contrast(81%)',
            // },
            img: {
              filter:
                'brightness(0) saturate(100%) invert(79%) sepia(83%) saturate(586%) hue-rotate(131deg) brightness(97%) contrast(96%)',
            },
          },

          '.heading-text': {
            color: theme.palette.secondary.main,
          },
        },
      },

      '.heading-btn-box': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: theme.spacing(0.75),

        '.text-btn': {
          color: `${theme.palette.secondary.main} !important`,
          whiteSpace: 'nowrap',
        },

        '.slider-btn-box': {
          border: `1px solid ${theme.palette.tertiary.main}`,
          borderRadius: theme.spacing(1.25),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        },
      },
    },

    '.embla': {
      '--embla-slide-number': 'calc(100% / 4)',
      '--embla-slide-gap': theme.spacing(0.375),
      width: '100%',
      borderRadius: theme.spacing(0.375),
      overflow: 'hidden',

      '.embla__viewport': {
        overflow: 'hidden',
        paddingTop: theme.spacing(1),
        margin: `${theme.spacing(0)} calc(var(--embla-slide-gap) - var(--embla-slide-gap) - var(--embla-slide-gap))`,

        '.embla__container': {
          display: 'flex',

          '.embla__slide': {
            minWidth: '0',
            flex: '0 0 var(--embla-slide-number)',
            padding: '0 var(--embla-slide-gap)',
          },
        },
      },
    },

    '.game-card-wrap': {
      '.game-card': {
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
        },

        '@media (hover: hover) and (pointer: fine)': {
          '&:hover': {
            transform: `translateY(${theme.spacing(-0.75)})`,
          },
        },

        '@media (pointer: coarse)': {
          /* All touch devices: iPhone, iPad, Android */
          '&:hover': {
            /* Disable hover animation on touch devices */
            transform: 'none !important;',
          },
        },
      },

      '.game-indicator-box': {
        width: '100%',
        height: theme.spacing(2.25),
        border: `1px solid ${theme.palette.primary.main}`,
        borderRadius: theme.spacing(0.375),
        color: theme.palette.primary.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.4,
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing(1, 0.5),
        marginTop: theme.spacing(0.5),
      },
    },

    '.progress-bar-wrap': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(0.5),
      padding: theme.spacing(0.75, 1),
      marginTop: theme.spacing(1),

      '.progress-level-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: theme.spacing(1),
        marginBottom: theme.spacing(0.5),

        '.title-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },

        '.level-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          textAlign: 'right',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: theme.spacing(0.25),

          svg: {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            fill: theme.palette.coolGrey.main,
          },
        },
      },

      '.linear-progress-wrapper': {
        padding: theme.spacing(0.5, 0),

        '.MuiLinearProgress-root': {
          backgroundColor: theme.palette.darkElectricBlue.main,
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '&.qualifying-games-wrapper': {
      '.heading-wrap': {
        '.heading-text-box': {
          '.icon-box': {
            width: theme.spacing(1.125),
            minWidth: theme.spacing(1.125),
            height: theme.spacing(1.125),
          },

          '.heading-text': {
            fontSize: theme.spacing(1.125),
          },
        },
      },

      '.embla': {
        '--embla-slide-number': 'calc(100% / 4)',
        '--embla-slide-gap': theme.spacing(0.25),
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '&.qualifying-games-wrapper': {
      '.heading-wrap': {
        '.heading-text-box': {
          gap: theme.spacing(0.5),

          '.icon-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
          },

          '.heading-text': {
            fontSize: theme.spacing(1),
          },
        },

        '.heading-btn-box': {
          gap: theme.spacing(0.375),

          '.slider-btn-box': {
            '.MuiButtonBase-root': {
              width: `${theme.spacing(2)} !important`,
              minWidth: `${theme.spacing(2)} !important`,
              height: `${theme.spacing(2)} !important`,
            },
          },
        },
      },

      '.embla': {
        '--embla-slide-number': 'calc(100% / 4)',
        '--embla-slide-gap': theme.spacing(0.25),
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '&.qualifying-games-wrapper': {
      margin: theme.spacing(1, 0),

      '.embla': {
        '--embla-slide-number': 'calc(100% / 4)',
        '--embla-slide-gap': theme.spacing(0.25),
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '&.qualifying-games-wrapper': {
      '.embla': {
        '--embla-slide-number': 'calc(100% / 3)',
        '--embla-slide-gap': theme.spacing(0.188),
      },
    },
  },
}));

export default QualifyingGamesWrapper;
