import { Box, styled } from '@mui/material';

const LandingWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),

  '.landing-page-wrap': {
    '.landing-section': {
      '.landing-wrap': {
        '.landing-banner-slider-wrapper': {
          '.landing-banner-slider-section': {
            '.landing-banner-slider-wrap': {
              '.landing-banner-slider-box': {
                '.text-box': {
                  button: {
                    marginTop: theme.spacing(10),
                    backgroundColor: 'transparent !important',
                    border: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.5) !important`,
                    borderRadius: '999px !important',
                    color: `${theme.palette.secondary.main} !important`,

                    '&:hover': {
                      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.15) !important`,
                    },
                  },
                },
              },
            },
          },
        },

        '.tabs-wrapper': {
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          margin: `${theme.spacing(1.75)} auto`,
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.landing-page-wrap': {
      '.landing-section': {
        '.landing-wrap': {
          '.tabs-wrapper': {
            margin: `${theme.spacing(1.25)} auto`,
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.landing-page-wrap': {
      '.landing-section': {
        '.landing-wrap': {
          '.tabs-wrapper': {
            margin: `${theme.spacing(1)} auto`,
          },
        },
      },
    },
  },
}));

export default LandingWrapper;
