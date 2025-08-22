import { Box, styled } from '@mui/material';

const PromotionContentWrapper = styled(Box)(({ theme }) => ({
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
              aspectRatio: '663/362',
              overflow: 'hidden',

              img: {
                width: '100%',
                height: '100%',
                borderRadius: 'inherit',
                objectFit: 'cover',
                objectPosition: 'center',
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
          '.promotion-content-box': {},
        },
      },
    },
  },
}));

export default PromotionContentWrapper;
