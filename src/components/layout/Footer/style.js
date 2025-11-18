import { Box, styled } from '@mui/material';

const FooterWrapper = styled(Box)(({ theme }) => ({
  '.footer-section': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    marginTop: 'auto',

    '.footer-wrap': {
      width: '100%',
      padding: theme.spacing(2.5, 2, 0),
      margin: `${theme.spacing(0)} auto`,

      '.footer-container': {
        width: '100%',

        '.footer-nav-links-grid': {
          '--footer-nav-links-grid-number': 6,
          '--footer-nav-links-grid-gap': theme.spacing(1.5, 1),
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--footer-nav-links-grid-number), 1fr)',
          gap: 'var(--footer-nav-links-grid-gap)',
          margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,
        },

        '.footer-nav-link-wrap': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 500,
            lineHeight: 1.4,
            textTransform: 'uppercase',
          },

          '.footer-nav-link-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.75),

            '.link-text': {
              '--current-color': theme.palette.coolGrey.main,
              '--hover-current-color': theme.palette.secondary.main,
              color: 'var(--current-color)',
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              textDecoration: 'none',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              gap: theme.spacing(0.25),
              transition: '200ms all ease-in-out',

              '.icon-box': {
                width: theme.spacing(1.125),
                minWidth: theme.spacing(1.125),
                height: theme.spacing(1.125),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                svg: {
                  width: theme.spacing(0.625),
                  height: theme.spacing(0.625),
                  fill: 'var(--current-color)',
                  transition: '200ms all ease-in-out',
                },
              },

              '&:hover': {
                color: 'var(--hover-current-color)',

                '.icon-box': {
                  svg: {
                    fill: 'var(--hover-current-color)',
                  },
                },
              },
            },
          },
        },

        '.brand-logo-wrap': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(1.25),

          '.brand-logo-box': {
            width: '100%',
            maxWidth: theme.spacing(7.125),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            img: {
              width: '100%',
              maxWidth: '100%',
              height: 'auto',
            },
          },

          '.footer-social-box': {
            width: '100%',
            maxWidth: theme.spacing(17.25),
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(1),

            '.icon-base-btn': {
              width: `${theme.spacing(1.5)} !important`,
              minWidth: `${theme.spacing(1.5)} !important`,
              height: `${theme.spacing(1.5)} !important`,
              borderRadius: `${theme.spacing(0)} !important`,
              padding: `${theme.spacing(0)} !important`,

              svg: {
                fill: `${theme.palette.secondary.main} !important`,
              },

              '&:hover': {
                backgroundColor: 'transparent !important',
              },
            },
          },
        },

        '.footer-text-wrap': {
          width: '100%',
          maxWidth: theme.spacing(75.625),
          margin: `${theme.spacing(0)} auto`,

          '.footer-text-box': {
            width: '100%',
            maxWidth: theme.spacing(67.25),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            gap: theme.spacing(1.25),
            padding: theme.spacing(2, 0),
            margin: `${theme.spacing(0)} auto`,

            '.footer-icons': {
              display: 'flex',
              gap: theme.spacing(1),
              justifyContent: 'center',
              alignItems: 'center',
            },
            '.footer-img': {
              width: theme.spacing(3),
            },

            '.footer-text': {
              color: theme.palette.spanishGray.main,
              fontSize: theme.spacing(0.813),
              fontWeight: 400,
              lineHeight: 1.4,
              textAlign: 'center',

              '&.strong-text': {
                fontWeight: 700,
              },
            },

            '.footer-text-link': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.813),
              fontWeight: 400,
              lineHeight: 1.4,
              textDecoration: 'none',
              textAlign: 'center',
              transition: '200ms all ease-in-out',

              '&:hover': {
                color: theme.palette.secondary.main,
              },
            },

            '.footer-text-link-box': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              '.footer-text': {
                borderRight: `1px solid ${theme.palette.spanishGray.main}`,
                padding: theme.spacing(0, 0.5),

                '&:last-child': {
                  borderRight: 'none',
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.footer-section': {
      '.footer-wrap': {
        padding: theme.spacing(2.5, 1.5, 0),

        '.footer-container': {
          '.footer-nav-links-grid': {
            '--footer-nav-links-grid-number': 4,
            '--footer-nav-links-grid-gap': theme.spacing(1.5, 1),

            '.footer-nav-link-wrap': {
              gap: theme.spacing(0.75),

              '.footer-nav-link-box': {
                gap: theme.spacing(0.5),
              },
            },

            '.brand-logo-wrap': {
              gridColumnStart: '1',
              gridColumnEnd: '4',
              gridRowStart: '1',
            },

            '.language-dropdown-box': {
              gridColumnStart: '4',
              gridColumnEnd: '6',
              gridRowStart: '1',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.footer-section': {
      '.footer-wrap': {
        padding: theme.spacing(1.5, 1, 0),

        '.footer-container': {
          '.footer-nav-links-grid': {
            '--footer-nav-links-grid-number': 3,
            '--footer-nav-links-grid-gap': theme.spacing(1.5, 1),

            '.footer-nav-link-wrap': {
              gap: theme.spacing(0.5),

              '.title-text': {
                fontSize: theme.spacing(0.875),
              },

              '.footer-nav-link-box': {
                gap: theme.spacing(0.25),

                '.link-text': {
                  fontSize: theme.spacing(0.75),

                  '.icon-box': {
                    width: theme.spacing(1),
                    minWidth: theme.spacing(1),
                    height: theme.spacing(1),

                    svg: {
                      width: theme.spacing(0.5),
                      height: theme.spacing(0.5),
                    },
                  },
                },
              },
            },

            '.brand-logo-wrap': {
              gridColumnStart: '1',
              gridColumnEnd: '3',
              gridRowStart: '1',
            },

            '.language-dropdown-box': {
              gridColumnStart: '3',
              gridColumnEnd: '4',
              gridRowStart: '1',
            },
          },

          '.footer-text-wrap': {
            '.footer-text-box': {
              gap: theme.spacing(1),
              padding: theme.spacing(1.25, 0),

              '.footer-text, .footer-text-link': {
                fontSize: theme.spacing(0.75),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.footer-section': {
      '.footer-wrap': {
        padding: theme.spacing(1.5, 1, 0),

        '.footer-container': {
          '.footer-nav-links-grid': {
            '--footer-nav-links-grid-number': 2,
            '--footer-nav-links-grid-gap': theme.spacing(1.5, 1),

            '.brand-logo-wrap': {
              gridColumnStart: '1',
              gridColumnEnd: '2',
              gridRowStart: '1',
            },

            '.language-dropdown-box': {
              gridColumnStart: '2',
              gridColumnEnd: '3',
              gridRowStart: '1',
            },
          },

          '.footer-text-wrap': {
            '.footer-text-box': {
              '.footer-text, .footer-text-link': {
                fontSize: theme.spacing(0.625),
              },
            },
          },
        },
      },
    },
  },
}));

export default FooterWrapper;
