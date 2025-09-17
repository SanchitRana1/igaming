import { Box, styled } from '@mui/material';

const WinningListSliderWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(2)} auto`,

  '.winning-list-slider-section': {
    '.winning-list-slider-wrap': {
      '.winning-list-slider-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        margin: `${theme.spacing(0)} auto`,

        '.custom-section-heading-wrapper': {
          '.icon-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),

            svg: {
              animation: 'liveDotBlink 1000ms linear infinite',

              '@keyframes liveDotBlink': {
                '0%, 100%': {
                  fill: theme.palette.success.light,
                },

                '33.333%': {
                  fill: theme.palette.success.main,
                },

                '66.666%': {
                  fill: theme.palette.success.dark,
                },
              },
            },
          },
        },

        '.winning-list-slider-container': {
          width: '100%',
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.5),
          padding: theme.spacing(0.75),

          '.embla': {
            '--embla-slide-number': 'calc(100% / 15)',
            '--embla-slide-gap': theme.spacing(0.25),
            width: '100%',
            borderRadius: theme.spacing(0.5),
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
                  transition: '500ms all ease-in-out',
                },
              },
            },
          },

          '.fade-in-animation': {
            animation: 'fadeInAnimation 700ms ease-in-out',

            '@keyframes fadeInAnimation': {
              '0%': {
                opacity: 0,
                transform: 'translateX(-100%)',
              },

              '50%': {
                opacity: 0.5,
                transform: 'translateY(50)',
              },
              '100%': {
                opacity: 1,
                transform: 'translateX(0)',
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
              '--embla-slide-number': 'calc(100% / 13)',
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
              '--embla-slide-number': 'calc(100% / 11)',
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
          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 9)',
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
          '.winning-list-slider-container': {
            '.embla': {
              '--embla-slide-number': 'calc(100% / 7)',
              '--embla-slide-gap': theme.spacing(0.25),
              borderRadius: theme.spacing(0.5),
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
              borderRadius: theme.spacing(0.5),
            },
          },
        },
      },
    },
  },
}));

export default WinningListSliderWrapper;
