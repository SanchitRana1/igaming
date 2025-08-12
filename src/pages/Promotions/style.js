import { Box, styled } from '@mui/material';

const PromotionsWrapper = styled(Box)(({ theme }) => ({
  '.promotions-page-wrap': {
    '.promotions-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.promotions-wrap': {
        '.tabs-wrapper': {
          width: '100%',
          margin: `${theme.spacing(1.75)} auto`,

          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },

        '.promotion-main-card-box': {
          width: '100%',
          margin: `${theme.spacing(2)} auto`,

          '.promotion-card': {
            flexDirection: 'row',
            gap: theme.spacing(2),

            '.promotion-card-body': {
              '--img-width': theme.spacing(15.75),
              minHeight: theme.spacing(17.75),

              '.img-wrap': {
                '.img-box': {
                  width: '100%',
                },
              },

              '.body-text-box': {
                '.title-text': {
                  fontSize: theme.spacing(2.5),
                },

                '.subtitle-text': {
                  fontSize: theme.spacing(1.5),
                },
              },
            },

            '.promotion-card-footer': {
              '.footer-text-box': {
                '.title-text': {
                  fontSize: theme.spacing(1.5),
                },
              },
            },
          },
        },

        '.promotions-grid-wrap': {
          margin: `${theme.spacing(2)} auto`,

          '.promotions-grid-box': {
            '--promotions-grid-number': 3,
            '--promotions-grid-gap': theme.spacing(2),
            display: 'grid',
            gridTemplateColumns: 'repeat(var(--promotions-grid-number), 1fr)',
            gap: 'var(--promotions-grid-gap)',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotion-main-card-box': {
            '.promotion-card': {
              flexDirection: 'row',
              gap: theme.spacing(1),
            },
          },

          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(1),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(1),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(1),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 1,
              '--promotions-grid-gap': theme.spacing(1),
            },
          },
        },
      },
    },
  },
}));

export default PromotionsWrapper;
