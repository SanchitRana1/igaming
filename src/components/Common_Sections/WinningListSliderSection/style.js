import { Box, styled } from '@mui/material';

const WinningListSliderWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(2)} auto`,

  '.winning-list-slider-section': {
    '.winning-list-slider-wrap': {
      '.winning-list-slider-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,

        '.heading-wrap': {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(1),
          marginBottom: theme.spacing(1),

          '.heading-text-box': {
            '--heading-text-color': theme.palette.white.main,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.75),

            '.icon-box': {
              width: theme.spacing(1.25),
              minWidth: theme.spacing(1.25),
              height: theme.spacing(1.25),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              svg: {
                width: 'inherit',
                height: 'inherit',
                fill: 'var(--heading-text-color)',
              },
            },

            '.heading-text': {
              color: 'var(--heading-text-color)',
              fontSize: theme.spacing(1.25),
              fontWeight: 600,
              lineHeight: 1.4,
            },
          },

          '.heading-btn-box': {
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: theme.spacing(0.75),

            '.text-btn': {
              color: `${theme.palette.secondary.main} !important`,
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

        '.winning-list-slider-container': {
          width: '100%',
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.625),
          padding: theme.spacing(0.75),

          '.embla': {
            '--embla-slide-number': 'calc(100% / 15)',
            '--embla-slide-gap': theme.spacing(0.25),
            width: '100%',
            borderRadius: theme.spacing(0.625),
            overflow: 'hidden',

            '.embla__viewport': {
              overflow: 'hidden',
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
  },

  [theme.breakpoints.down('xxl')]: {
    '.winning-list-slider-section': {
      '.winning-list-slider-wrap': {
        '.winning-list-slider-box': {
          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 12)',
              '--embla-slide-gap': theme.spacing(0.25),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.winning-list-slider-section': {
      '.winning-list-slider-wrap': {
        '.winning-list-slider-box': {
          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 10)',
              '--embla-slide-gap': theme.spacing(0.25),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.winning-list-slider-section': {
      '.winning-list-slider-wrap': {
        '.winning-list-slider-box': {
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

          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 8)',
              '--embla-slide-gap': theme.spacing(0.25),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.winning-list-slider-section': {
      '.winning-list-slider-wrap': {
        '.winning-list-slider-box': {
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

          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 7)',
              '--embla-slide-gap': theme.spacing(0.25),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.winning-list-slider-section': {
      '.winning-list-slider-wrap': {
        '.winning-list-slider-box': {
          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 6)',
              '--embla-slide-gap': theme.spacing(0.25),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.winning-list-slider-section': {
      '.winning-list-slider-wrap': {
        '.winning-list-slider-box': {
          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 4)',
              '--embla-slide-gap': theme.spacing(0.25),
            },
          },
        },
      },
    },
  },
}));

export default WinningListSliderWrapper;
