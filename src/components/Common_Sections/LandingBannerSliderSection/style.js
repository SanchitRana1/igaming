import { Box, styled } from '@mui/material';

const LandingBannerSliderWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75, 0)}`,

  '.landing-banner-slider-section': {
    '.landing-banner-slider-wrap': {
      '.landing-banner-slider-box': {
        width: '100%',
        margin: `${theme.spacing(0)} auto`,

        '.landing-simple-banner-wrapper': {
          height: '100%',
          margin: `${theme.spacing(0)}`,
          cursor: 'pointer',

          '.landing-simple-banner-section': {
            height: '100%',

            '.landing-simple-banner-wrap': {
              height: '100%',

              '.landing-simple-banner-box': {
                height: '100%',
              },
            },
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 1)',
          '--embla-slide-gap': theme.spacing(0.5),
          width: '100%',
          borderRadius: theme.spacing(0.625),
          overflow: 'hidden',

          '.embla__viewport': {
            overflow: 'hidden',
            margin: `${theme.spacing(0)} calc(var(--embla-slide-gap) - var(--embla-slide-gap) - var(--embla-slide-gap))`,

            '.embla__container': {
              display: 'flex',

              '.embla__slide': {
                minWidth: '0',
                flex: '0 0 var(--embla-slide-number)',
                padding: '0 var(--embla-slide-gap)',
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,
  },
}));

export default LandingBannerSliderWrapper;
