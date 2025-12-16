import { Box, styled } from '@mui/material';

const GamesSliderWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(2)} auto`,

  '.games-slider-section': {
    '.games-slider-wrap': {
      '.games-slider-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,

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

        '.playing-text-box': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          marginTop: theme.spacing(1),

          img: {
            width: theme.spacing(0.875),
            minWidth: theme.spacing(0.875),
            height: theme.spacing(0.875),
          },

          '.playing-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1,
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 8.4)',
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
      },
    },
  },

  [theme.breakpoints.down('xxl')]: {
    '.games-slider-section': {
      '.games-slider-wrap': {
        '.games-slider-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 8)',
            '--embla-slide-gap': theme.spacing(0.375),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.games-slider-section': {
      '.games-slider-wrap': {
        '.games-slider-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 7)',
            '--embla-slide-gap': theme.spacing(0.375),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.games-slider-section': {
      '.games-slider-wrap': {
        '.games-slider-box': {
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
            '--embla-slide-number': 'calc(100% / 6)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.games-slider-section': {
      '.games-slider-wrap': {
        '.games-slider-box': {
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
            '--embla-slide-number': 'calc(100% / 5)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.games-slider-section': {
      '.games-slider-wrap': {
        '.games-slider-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 4)',
            '--embla-slide-gap': theme.spacing(0.25),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.games-slider-section': {
      '.games-slider-wrap': {
        '.games-slider-box': {
          '.embla': {
            '--embla-slide-number': 'calc(100% / 3)',
            '--embla-slide-gap': theme.spacing(0.188),
          },
        },
      },
    },
  },
}));

export default GamesSliderWrapper;
