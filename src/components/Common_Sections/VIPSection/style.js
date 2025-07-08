import { Box, styled } from '@mui/material';

const VIPWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75, 0)}`,

  '.vip-section': {
    '.vip-wrap': {
      width: '100%',

      '.vip-box': {
        width: '100%',
        maxWidth: theme.layoutComponent.containerWidth,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(2.25),
        margin: `${theme.spacing(0)} auto`,
        position: 'relative',

        '.text-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(2.25),
            fontWeight: 600,
            lineHeight: 1.3,
          },

          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
          },
        },

        '.vip-cards-grid': {
          '--vip-cards-grid-number': '2',
          '--vip-cards-grid-gap': theme.spacing(2),
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--vip-cards-grid-number), 1fr)',
          gap: 'var(--vip-cards-grid-gap)',
        },

        '.vip-card': {
          backgroundColor: theme.palette.oxfordBlue.main,
          borderBottom: `5px solid ${theme.palette.indigoRainbow.main}`,
          borderRadius: theme.spacing(0.75),

          '.card-header': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.75),
            padding: theme.spacing(1.25, 1.5, 0.5),

            '.icon-box': {
              width: theme.spacing(2.5),
              minWidth: theme.spacing(2.5),
              height: theme.spacing(2.5),
              backgroundColor: theme.palette.primary.main,
              borderRadius: theme.spacing(0.25),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              svg: {
                width: theme.spacing(1.5),
                height: theme.spacing(1.5),
                fill: theme.palette.white.main,
                filter: `drop-shadow(2px 2px 0 ${theme.palette.black.main})`,
                WebkitFilter: `drop-shadow(2px 2px 0 ${theme.palette.black.main})`,
              },

              img: {
                width: theme.spacing(1.5),
                height: theme.spacing(1.5),
                objectFit: 'contain',
                objectPosition: 'center',
                filter: `drop-shadow(2px 2px 0 ${theme.palette.black.main})`,
                WebkitFilter: `drop-shadow(2px 2px 0 ${theme.palette.black.main})`,
              },
            },

            '.header-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,
            },
          },

          '.card-body': {
            padding: theme.spacing(0, 1.5, 1.25),

            '.body-text': {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },
        },
      },
    },

    '&.vip-section-row': {
      '.vip-wrap': {
        '.vip-box': {
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',

          '.text-box': {
            maxWidth: theme.spacing(27.625),
          },

          '.vip-cards-grid': {
            '--vip-cards-grid-gap': theme.spacing(1.25),
          },

          '.vip-card': {
            '.card-header': {
              '.icon-box': {
                backgroundColor: theme.palette.secondary.main,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.vip-section': {
      '.vip-wrap': {
        '.vip-box': {
          gap: theme.spacing(1.25),

          '.vip-cards-grid': {
            '--vip-cards-grid-gap': theme.spacing(1),
          },

          '.vip-card': {
            '.card-header': {
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: theme.spacing(0.75),
              padding: theme.spacing(1, 1.25, 0.5),

              '.icon-box': {
                width: theme.spacing(2),
                minWidth: theme.spacing(2),
                height: theme.spacing(2),

                svg: {
                  width: theme.spacing(1.25),
                  height: theme.spacing(1.25),
                },

                img: {
                  width: theme.spacing(1.25),
                  height: theme.spacing(1.25),
                },
              },
            },

            '.card-body': {
              padding: theme.spacing(0, 1.25, 1),
            },
          },
        },
      },

      '&.vip-section-row': {
        '.vip-wrap': {
          '.vip-box': {
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',

            '.text-box': {
              maxWidth: 'unset',
            },

            '.vip-cards-grid': {
              '--vip-cards-grid-gap': theme.spacing(1),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.vip-section': {
      '.vip-wrap': {
        '.vip-box': {
          gap: theme.spacing(1),

          '.text-box': {
            '.title-text': {
              fontSize: theme.spacing(1.75),
            },
          },

          '.vip-cards-grid': {
            '--vip-cards-grid-gap': theme.spacing(0.75),
          },

          '.vip-card': {
            borderRadius: theme.spacing(0.625),
          },
        },
      },

      '&.vip-section-row': {
        '.vip-wrap': {
          '.vip-box': {
            '.vip-cards-grid': {
              '--vip-cards-grid-gap': theme.spacing(0.75),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-section': {
      '.vip-wrap': {
        '.vip-box': {
          '.text-box': {
            gap: theme.spacing(0.75),

            '.title-text': {
              fontSize: theme.spacing(1.125),
            },
          },

          '.vip-cards-grid': {
            '--vip-cards-grid-number': '1',
          },
        },
      },
    },
  },
}));

export default VIPWrapper;
