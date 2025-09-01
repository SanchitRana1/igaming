import { Box, styled } from '@mui/material';

const PayOptionsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.pay-options-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.pay-options-wrap': {
      '.pay-options-box': {
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: theme.spacing(1.25),
        padding: theme.spacing(1.5, 2),

        '.text-box': {
          width: 'fit-content',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.375),

          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.25),
            fontWeight: 700,
            lineHeight: 1.4,
          },

          '.subtitle-text': {
            width: 'fit-content',
            backgroundColor: theme.palette.oxfordBlue.main,
            borderRadius: theme.spacing(0.25),
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 500,
            lineHeight: 1.4,
            padding: theme.spacing(0.125, 0.25),

            span: {
              color: theme.palette.secondary.main,
              fontSize: 'inherit',
              fontWeight: 'inherit',
              lineHeight: 'inherit',
            },
          },
        },

        '.pay-logo-img-wrap': {
          width: 'fit-content',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: theme.spacing(0.75),

          '.pay-logo-img-box': {
            width: 'fit-content',
            height: 'fit-content',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            img: {
              width: 'fit-content',
              maxWidth: theme.spacing(4.75),
              height: 'fit-content',
              maxHeight: theme.spacing(2),
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
        },

        '.currency-logo-img-wrap': {
          width: 'fit-content',

          '.currency-logo-img-box': {
            width: 'fit-content',

            '.MuiAvatar-root': {
              width: theme.spacing(2.25),
              height: theme.spacing(2.25),
              backgroundColor: theme.palette.cetaceanBlue.main,
              border: 0,
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1,

              img: {
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: theme.spacing(2.5, 0),

    '.pay-options-section': {
      '.pay-options-wrap': {
        '.pay-options-box': {
          gap: theme.spacing(1.25),
          padding: theme.spacing(1.25, 1.5),

          '.text-box': {
            '.title-text': {
              fontSize: theme.spacing(1.125),
            },
          },

          '.pay-logo-img-wrap': {
            gap: theme.spacing(0.5),

            '.pay-logo-img-box': {
              img: {
                maxWidth: theme.spacing(3.5),
                maxHeight: theme.spacing(1.5),
              },
            },
          },

          '.currency-logo-img-wrap': {
            '.currency-logo-img-box': {
              '.MuiAvatar-root': {
                width: theme.spacing(1.75),
                height: theme.spacing(1.75),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: theme.spacing(2, 0),

    '.pay-options-section': {
      '.pay-options-wrap': {
        '.pay-options-box': {
          '.text-box': {
            '.title-text': {
              fontSize: theme.spacing(1),
            },

            '.subtitle-text': {
              fontSize: theme.spacing(0.875),
            },
          },

          '.pay-logo-img-wrap': {
            gap: theme.spacing(0.5),

            '.pay-logo-img-box': {
              img: {
                maxWidth: theme.spacing(2.625),
                maxHeight: theme.spacing(1.125),
              },
            },
          },

          '.currency-logo-img-wrap': {
            '.currency-logo-img-box': {
              '.MuiAvatar-root': {
                width: theme.spacing(1.25),
                height: theme.spacing(1.25),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.pay-options-section': {
      '.pay-options-wrap': {
        '.pay-options-box': {
          padding: theme.spacing(1),
        },
      },
    },
  },
}));

export default PayOptionsWrapper;
