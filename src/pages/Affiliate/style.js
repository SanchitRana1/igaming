import { Box, styled } from '@mui/material';

const AffiliateWrapper = styled(Box)(({ theme }) => ({
  '.affiliate-page-wrap': {
    margin: theme.spacing(0),

    '.affiliate-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.affiliate-wrap': {
        '.heading-text-box': {
          display: 'flex',
          justifyContent: 'flex-start',
          gap: theme.spacing(0.75),

          '.logo-box': {
            width: '100%',
            maxWidth: theme.spacing(5.188),
            aspectRatio: '83/25',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },

          '.heading-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.75),
            fontWeight: 700,
            lineHeight: 1.4,
          },
        },

        '.tabs-wrapper': {
          width: '100%',
          margin: `${theme.spacing(1.75)} auto`,

          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },

            '.tabs-nav-box': {
              justifyContent: 'space-between',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.affiliate-page-wrap': {
      '.affiliate-section': {
        '.affiliate-wrap': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.affiliate-page-wrap': {
      '.affiliate-section': {
        '.affiliate-wrap': {
          '.heading-text-box': {
            '.logo-box': {
              maxWidth: theme.spacing(4.188),
            },

            '.heading-text': {
              fontSize: theme.spacing(1.25),
            },
          },

          '.tabs-wrapper': {
            '.tabs-box': {
              '.MuiTabs-root': {
                width: '100%',

                '.MuiButtonBase-root.MuiTab-root': {
                  flexGrow: 1,
                },
              },

              '.tabs-nav-box': {
                alignItems: 'flex-start',
                flexDirection: 'column',

                '.tabs-sub-content-box': {
                  width: '100%',
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.affiliate-page-wrap': {
      '.affiliate-section': {
        '.affiliate-wrap': {},
      },
    },
  },
}));

export default AffiliateWrapper;
