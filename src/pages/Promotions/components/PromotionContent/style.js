import { Box, styled } from '@mui/material';

const PromotionContentWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

  '.promotions-content-page-wrap': {
    '.promotion-content-section': {
      width: '100%',
      maxWidth: theme.spacing(41.5),
      margin: `${theme.spacing(0)} auto`,

      '.promotion-content-wrap': {
        '.promotion-content-box': {
          '.promotion-details-box': {
            '.img-box': {
              width: '100%',
              borderRadius: theme.spacing(0.75),
              aspectRatio: '1920/1080',
              overflow: 'hidden',

              img: {
                width: '100%',
                height: '100%',
                borderRadius: 'inherit',
                objectFit: 'cover',
                objectPosition: 'center',
              },
            },

            '.title-text-box': {
              width: '100%',
              display: 'flex',
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: theme.spacing(0.5),
              margin: theme.spacing(1.25, 0),

              '.title-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(1.75),
                fontWeight: 600,
                lineHeight: 1.4,
              },

              '.para-text': {
                color: theme.palette.coolGrey.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.4,
              },

              '.date-time-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: theme.spacing(0.5),
              },

              '.live-label': {
                width: 'fit-content',
                minHeight: theme.spacing(1.25),
                backgroundColor: theme.palette.success.main,
                borderRadius: theme.spacing(0.25),
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 500,
                lineHeight: 1.2,
                padding: theme.spacing(0.25, 0.5),
              },
            },

            '.text-box': {
              width: '100%',
              display: 'flex',
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: theme.spacing(0.5),

              '.inner-text-wrap': {
                width: '100%',

                '.inner-text-box': {
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-start',
                  flexDirection: 'column',
                  gap: theme.spacing(0.5),
                  padding: theme.spacing(1, 0),

                  '&:not(:last-child)': {
                    borderBottom: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.2)`,
                  },

                  '.inner-title-text': {
                    color: theme.palette.secondary.main,
                    fontSize: theme.spacing(1.25),
                    fontWeight: 600,
                    lineHeight: 1.4,
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    gap: theme.spacing(0.75),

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
                        fill: theme.palette.secondary.main,
                      },
                    },

                    '.MuiTypography-root': {
                      color: 'inherit',
                      fontSize: 'inherit',
                      fontWeight: 'inherit',
                      lineHeight: 'inherit',
                    },
                  },

                  '.inner-para-text': {
                    color: theme.palette.coolGrey.main,
                    fontSize: theme.spacing(0.875),
                    fontWeight: 500,
                    lineHeight: 1.4,
                  },
                },
              },
            },
          },

          '.faq-wrapper': {
            margin: theme.spacing(1.25, 0),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.promotions-content-page-wrap': {
      '.promotion-content-section': {
        '.promotion-content-wrap': {
          '.promotion-content-box': {},
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.promotions-content-page-wrap': {
      '.promotion-content-section': {
        '.promotion-content-wrap': {
          '.promotion-content-box': {},
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.promotions-content-page-wrap': {
      '.promotion-content-section': {
        '.promotion-content-wrap': {
          '.promotion-content-box': {
            '.promotion-details-box': {
              '.title-text-box': {
                margin: theme.spacing(1, 0),

                '.title-text': {
                  fontSize: theme.spacing(1.25),
                },

                '.date-time-text': {
                  fontSize: theme.spacing(0.75),
                },

                '.live-label': {
                  minHeight: theme.spacing(1.25),
                  fontSize: theme.spacing(0.625),
                  padding: theme.spacing(0.25, 0.375),
                },
              },

              '.text-box': {
                '.inner-text-wrap': {
                  '.inner-text-box': {
                    padding: theme.spacing(0.75, 0),

                    '.inner-title-text': {
                      fontSize: theme.spacing(1),
                      gap: theme.spacing(0.5),

                      '.icon-box': {
                        width: theme.spacing(1.125),
                        minWidth: theme.spacing(1.125),
                        height: theme.spacing(1.125),
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
}));

export default PromotionContentWrapper;
