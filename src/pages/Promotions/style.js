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
            flexDirection: 'row !important',
            gap: `${theme.spacing(2)} !important`,

            '.promotion-card-body': {
              '--img-width': `${theme.spacing(15.75)} !important`,

              '.img-wrap': {
                '.img-box': {
                  width: '100% !important',
                },
              },

              '.body-text-box': {
                '.title-text': {
                  fontSize: `${theme.spacing(2.5)} !important`,
                },

                '.subtitle-text': {
                  fontSize: `${theme.spacing(1.5)} !important`,
                },
              },
            },

            '.promotion-card-footer': {
              '.footer-text-box': {
                '.title-text': {
                  fontSize: `${theme.spacing(1.75)} !important`,
                },

                '.para-text, .date-time-text, .level-chip': {
                  fontSize: `${theme.spacing(1)} !important`,
                },
              },
            },
          },
        },

        '.promotions-grid-wrap': {
          margin: `${theme.spacing(2)} auto`,

          '.promotions-grid-box': {
            '--promotions-grid-number': 3,
            '--promotions-grid-gap-column': theme.spacing(2),
            '--promotions-grid-gap-row': theme.spacing(2),
            display: 'grid',
            gridTemplateColumns: 'repeat(var(--promotions-grid-number), 1fr)',
            columnGap: 'var(--promotions-grid-gap-column)',
            rowGap: 'var(--promotions-grid-gap-row)',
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
              '--promotions-grid-gap-column': theme.spacing(1),
              '--promotions-grid-gap-row': theme.spacing(1),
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
              '--promotions-grid-gap-column': theme.spacing(0.75),
              '--promotions-grid-gap-row': theme.spacing(1.5),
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
          '.tabs-wrapper': {
            '.tabs-box': {
              '.MuiTabs-root': {
                width: '100%',

                '.MuiButtonBase-root.MuiTab-root': {
                  flexGrow: 1,
                },
              },
            },
          },

          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap-column': theme.spacing(0.75),
              '--promotions-grid-gap-row': theme.spacing(1.5),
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
          '.promotion-main-card-box': {
            '.promotion-card': {
              flexDirection: 'column !important',
              gap: `${theme.spacing(1)} !important`,

              '.promotion-card-body': {
                '--img-width': '100% !important',
              },

              '.promotion-card-footer': {
                '.footer-text-box': {
                  '.title-text': {
                    fontSize: `${theme.spacing(1.25)} !important`,
                  },

                  '.para-text, .date-time-text, .level-chip': {
                    fontSize: `${theme.spacing(0.875)} !important`,
                  },
                },
              },
            },
          },

          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 2,
              '--promotions-grid-gap-column': theme.spacing(0.75),
              '--promotions-grid-gap-row': theme.spacing(1.5),
            },
          },
        },
      },
    },
  },
}));

export default PromotionsWrapper;
