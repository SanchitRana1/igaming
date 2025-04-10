import { Box, styled } from '@mui/material';

const PromotionsWrapper = styled(Box)(({ theme }) => ({
  '.promotions-page-wrap': {
    '.promotions-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.promotions-wrap': {
        '.promotions-grid-wrap': {
          margin: `${theme.spacing(2)} auto`,

          '.promotion-title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.25),
            fontWeight: 600,
            lineHeight: 1.4,
            marginBottom: theme.spacing(1),
          },

          '.promotions-grid-box': {
            '--promotions-grid-number': 3,
            '--promotions-grid-gap': theme.spacing(2),
            display: 'grid',
            gridTemplateColumns: 'repeat(var(--promotions-grid-number), 1fr)',
            gap: 'var(--promotions-grid-gap)',
          }
        },

        '.btn-box': {
          width: '100%',
          maxWidth: theme.spacing(13.75),
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.75),
          margin: `${theme.spacing(2)} auto`,
        }
      }
    }
  },

  [theme.breakpoints.down('xxl')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(1.5),
            }
          }
        }
      }
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(0.75),
            }
          }
        }
      }
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotion-title-text': {
              fontSize: theme.spacing(1.125),
            },
            
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(0.5),
            }
          }
        }
      }
    },
  },

  [theme.breakpoints.down('md')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotion-title-text': {
              fontSize: theme.spacing(1),
            },
            
            '.promotions-grid-box': {
              '--promotions-grid-number': 3,
              '--promotions-grid-gap': theme.spacing(0.5),
            }
          }
        }
      }
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 2,
              '--promotions-grid-gap': theme.spacing(0.5),
            }
          }
        }
      }
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.promotions-page-wrap': {
      '.promotions-section': {
        '.promotions-wrap': {
          '.promotions-grid-wrap': {
            '.promotions-grid-box': {
              '--promotions-grid-number': 2,
              '--promotions-grid-gap': theme.spacing(0.375),
            }
          }
        }
      }
    },
  },
}));

export default PromotionsWrapper;
