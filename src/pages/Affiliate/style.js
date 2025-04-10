import { Box, styled } from '@mui/material';

const AffiliateWrapper = styled(Box)(({ theme }) => ({
  '.affiliate-page-wrap': {
    margin: theme.spacing(0),

    '.affiliate-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.affiliate-wrap': {
        '.landing-simple-banner-wrapper': {
          margin: theme.spacing(0, 0, 2),

          '.landing-simple-banner-section': {
            '.landing-simple-banner-wrap': {
              '.landing-simple-banner-box': {
                padding: theme.spacing(0, 2.875),

                '.bg-img-box': {
                  height: '100%',
                  backgroundPosition: 'right center',
                },

                '.text-box': {
                  maxWidth: theme.spacing(35.75),
                  padding: theme.spacing(4.375, 0),
                },
              },
            },
          },
        },

        '.referral-link-wrapper, .referral-steps-demo-wrapper, .faq-wrapper': {
          margin: theme.spacing(2, 0),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.affiliate-page-wrap': {
      '.affiliate-section': {
        '.affiliate-wrap': {
          '.landing-simple-banner-wrapper': {
            '.landing-simple-banner-section': {
              '.landing-simple-banner-wrap': {
                '.landing-simple-banner-box': {
                  padding: theme.spacing(0, 2),
                },
              },
            },
          },
        }
      }
    }
  },

  [theme.breakpoints.down('md')]: {
    '.affiliate-page-wrap': {
      '.affiliate-section': {
        '.affiliate-wrap': {
          '.landing-simple-banner-wrapper': {
            '.landing-simple-banner-section': {
              '.landing-simple-banner-wrap': {
                '.landing-simple-banner-box': {
                  padding: theme.spacing(0, 1.5),

                  '.text-box': {
                    padding: theme.spacing(2.5, 0, 1.5),
                  },
                },
              },
            },
          },
        }
      }
    }
  },
  
  [theme.breakpoints.down('sm')]: {
    '.affiliate-page-wrap': {
      '.affiliate-section': {
        '.affiliate-wrap': {
          '.landing-simple-banner-wrapper': {
            '.landing-simple-banner-section': {
              '.landing-simple-banner-wrap': {
                '.landing-simple-banner-box': {
                  padding: theme.spacing(0, 1),

                  '.text-box': {
                    padding: theme.spacing(1, 0),
                  },
                },
              },
            },
          },
        }
      }
    }
  },
}));

export default AffiliateWrapper;
