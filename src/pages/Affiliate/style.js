import { Box, styled } from '@mui/material';

const AffiliateWrapper = styled(Box)(({ theme }) => ({
  '.affiliate-page-wrap': {
    margin: theme.spacing(0),

    '.affiliate-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      paddingBottom: theme.spacing(4),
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
}));

export default AffiliateWrapper;
