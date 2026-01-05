import { Box, styled } from '@mui/material';

const LiveRainWrapper = styled(Box)(({ theme }) => ({
  '&.live-rain-wrapper': {
    width: '100%',
    minHeight: theme.layoutComponent.liveRainCardHeight,
    zIndex: 1,
    padding: theme.spacing(0.75),

    '.live-rain-card': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.dark,
      border: `1px solid ${theme.palette.primary.main}`,
      borderRadius: theme.spacing(0.5),
      overflow: 'hidden',

      '.live-rain-card-body': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: theme.spacing(0.75),
        zIndex: 0,
        padding: theme.spacing(0.625),
        position: 'relative',

        '&::before': {
          content: '""',
          width: '100%',
          height: '100%',
          backgroundImage: 'url("/assets/images/svg-images/btn-bg-img.svg")',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -1,
          opacity: 0.75,
          pointerEvents: 'none',
          position: 'absolute',
          inset: theme.spacing(0),
        },

        '.title-text-box': {
          width: 'fit-content',
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.25),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 600,
            lineHeight: 1.4,
          },

          '.chips-wrap': {
            width: 'fit-content',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.375),

            '.chip': {
              width: 'fit-content',
              height: theme.spacing(1.5),
              minHeight: theme.spacing(1.5),
              backgroundColor: 'transparent',
              border: `1px solid ${theme.palette.secondary.main}`,
              borderRadius: theme.spacing(0.25),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: theme.spacing(0.375),
              padding: theme.spacing(0.25, 0.375),

              svg: {
                width: theme.spacing(0.75),
                minWidth: theme.spacing(0.75),
                height: theme.spacing(0.75),
                fill: theme.palette.white.main,
              },

              '.text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 500,
                lineHeight: 1,
                textAlign: 'center',
                whiteSpace: 'nowrap',
              },
            },
          },
        },

        '.btn-box': {
          width: 'fit-content',
          display: 'flex',
          alignItems: 'flex-end',
          flexDirection: 'column',
          gap: theme.spacing(0.25),

          '.join-btn': {
            height: `${theme.spacing(1.5)} !important`,
            minHeight: `${theme.spacing(1.5)} !important`,
            fontSize: `${theme.spacing(0.75)} !important`,
            padding: `${theme.spacing(0.25, 0.75)} !important`,
          },

          '.tip-modal-btn-box': {
            width: 'fit-content',
            height: theme.spacing(1.5),
            minHeight: theme.spacing(1.5),
            backgroundColor: 'transparent',
            border: `1px solid ${theme.palette.secondary.main}`,
            borderRadius: theme.spacing(0.25),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: theme.spacing(0.375),
            padding: theme.spacing(0.25, 0, 0.25, 0.375),

            '.text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1,
              textAlign: 'center',
              whiteSpace: 'nowrap',
            },

            '.tip-modal-btn': {
              width: `${theme.spacing(1.5)} !important`,
              minWidth: `${theme.spacing(1.5)} !important`,
              height: `${theme.spacing(1.5)} !important`,
              borderRadius: `${theme.spacing(0, 0.25, 0.25, 0)} !important`,
              padding: `${theme.spacing(0.25)} !important`,

              'svg, img': {
                width: `${theme.spacing(0.75)} !important`,
                height: `${theme.spacing(0.75)} !important`,
              },
            },
          },
        },
      },

      '.MuiAccordion-root.accordion': {
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: `${theme.spacing(0)} !important`,
        margin: theme.spacing(0),

        '.accordion-header': {
          backgroundColor: theme.palette.oxfordBlue.main,
          padding: theme.spacing(0.5, 0.625),
        },

        '.accordion-body': {
          padding: theme.spacing(0.5, 0.625),

          '.tabs-wrapper': {
            '.tabs-box': {
              '.tabs-nav-box': {
                marginBottom: theme.spacing(0.625),
              },

              '.MuiTabs-root': {
                minHeight: 'unset',
                backgroundColor: theme.palette.tertiary.main,
                borderRadius: theme.spacing(0.375),
                padding: theme.spacing(0.125),

                '.MuiButtonBase-root.MuiTab-root': {
                  minWidth: 'unset',
                  minHeight: theme.spacing(1.5),
                  borderRadius: theme.spacing(0.25),
                  fontSize: theme.spacing(0.75),
                  flexGrow: 1,
                  gap: theme.spacing(0.375),
                  padding: theme.spacing(0.25, 0.75),

                  '.label-text': {
                    fontSize: theme.spacing(0.75),
                  },
                },

                '.MuiTabs-flexContainer': {
                  gap: theme.spacing(0.25),
                },

                '.MuiTabs-scroller': {
                  borderRadius: theme.spacing(0.25),

                  '.MuiTabs-indicator': {
                    borderRadius: theme.spacing(0.25),
                  },
                },
              },
            },
          },

          '.top-rain-contributors-box': {
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.125),

            '.top-rain-contributors-list-item': {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: theme.spacing(0.5),
              padding: theme.spacing(0.25),

              '.user-box': {
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: theme.spacing(0.5),

                '.user-icon-box': {
                  width: theme.spacing(0.875),
                  minWidth: theme.spacing(0.875),
                  height: theme.spacing(0.875),
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',

                  'svg, img': {
                    width: '100%',
                    height: '100%',
                  },

                  svg: {
                    fill: theme.palette.white.main,
                  },

                  img: {
                    objectFit: 'contain',
                    objectPosition: 'center',
                  },
                },

                '.user-text': {
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.75),
                  fontWeight: 400,
                  lineHeight: 1.4,
                },
              },

              '.amount-text': {
                color: theme.palette.secondary.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 600,
                lineHeight: 1.4,
              },
            },
          },
        },

        '&.Mui-expanded': {
          margin: theme.spacing(0),
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {},

  [theme.breakpoints.down('lg')]: {},

  [theme.breakpoints.down('md')]: {},
}));

export default LiveRainWrapper;
