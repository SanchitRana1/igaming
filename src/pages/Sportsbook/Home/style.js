import { Box, styled } from '@mui/material';

const SportsbookHomeWrapper = styled(Box)(({ theme }) => ({
  '.sportsbook-home-page-wrap': {
    margin: theme.spacing(0),

    '.sportsbook-home-section': {
      '.sportsbook-home-wrap': {
        '.popper-search-field-wrapper, .search-field-wrapper, .tabs-wrapper': {
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          margin: `${theme.spacing(1.75)} auto`,
        },

        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },
      },
    },

    '.games-categories-tabs-wrap': {
      '.tabs-wrapper': {
        '.tabs-box': {
          '.MuiTabs-root': {
            width: '100% !important',

            '.MuiButtonBase-root.MuiTab-root': {
              width: `${theme.spacing(6.25)} !important`,
              justifyContent: 'flex-end !important',
              padding: `${theme.spacing(1.25, 0.875, 0.5, 0.875)} !important`,

              '.icon-box': {
                width: `${theme.spacing(2)} !important`,
                height: `${theme.spacing(2)} !important`,
              },

              '.label-text': {
                width: '100%',
                fontSize: theme.spacing(0.75),
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              },
            },

            '.MuiTabs-flexContainer': {
              gap: `${theme.spacing(0)} !important`,
            },
          },
        },
      },
    },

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

            img: {
              filter:
                'brightness(0) saturate(100%) invert(96%) sepia(6%) saturate(2756%) hue-rotate(66deg) brightness(97%) contrast(81%)',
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

    '.load-more-btn-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
      gap: theme.spacing(1),
      margin: `${theme.spacing(2)} auto`,

      '.display-text': {
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.sportsbook-home-page-wrap': {
      '.sportsbook-home-section': {
        '.sportsbook-home-wrap': {
          '.popper-search-field-wrapper, .search-field-wrapper, .tabs-wrapper': {
            margin: `${theme.spacing(1.25)} auto`,
          },
        },
      },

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
    },
  },

  [theme.breakpoints.down('md')]: {
    '.sportsbook-home-page-wrap': {
      '.sportsbook-home-section': {
        '.sportsbook-home-wrap': {
          '.popper-search-field-wrapper, .search-field-wrapper, .tabs-wrapper': {
            margin: `${theme.spacing(1)} auto`,
          },
        },
      },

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
    },
  },
}));

export default SportsbookHomeWrapper;
