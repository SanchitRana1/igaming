import { Box, styled } from '@mui/material';

const FeaturesWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.features-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.features-wrap': {
      '.features-cards-grid': {
        '--features-cards-grid-columns': '12',
        '--features-cards-grid-rows': '2',
        '--features-cards-grid-gap': theme.spacing(0.5),
        display: 'grid',
        gridTemplateColumns: 'repeat(var(--features-cards-grid-columns), 1fr)',
        gridTemplateRows: 'repeat(var(--features-cards-grid-rows), 1fr)',
        gap: 'var(--features-cards-grid-gap)',

        '.feature-card:nth-child(1)': {
          backgroundImage: `url("/assets/images/stock-images/feature-card-bg-large-img.webp")`,
          gridColumn: 'span 3 / span 3',
          gridRow: 'span 2 / span 2',
        },

        '.feature-card:nth-child(2)': {
          backgroundImage: `url("/assets/images/stock-images/feature-card-bg-large-img.webp")`,
          gridColumn: 'span 3 / span 3',
          gridRow: 'span 2 / span 2',
          gridColumnStart: '4',
        },

        '.feature-card:nth-child(3)': {
          backgroundImage: `url("/assets/images/stock-images/feature-card-bg-small-img.webp")`,
          gridColumn: 'span 3 / span 3',
          gridColumnStart: '7',
        },

        '.feature-card:nth-child(4)': {
          backgroundImage: `url("/assets/images/stock-images/feature-card-bg-small-img.webp")`,
          gridColumn: 'span 3 / span 3',
          gridColumnStart: '10',
        },

        '.feature-card:nth-child(5)': {
          backgroundImage: `url("/assets/images/stock-images/feature-card-bg-small-img.webp")`,
          gridColumn: 'span 3 / span 3',
          gridColumnStart: '7',
          gridRowStart: '2',
        },

        '.feature-card:nth-child(6)': {
          backgroundImage: `url("/assets/images/stock-images/feature-card-bg-small-img.webp")`,
          gridColumn: 'span 3 / span 3',
          gridColumnStart: '10',
          gridRowStart: '2',
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.features-section': {
      '.features-wrap': {
        '.features-cards-grid': {
          '.feature-card:nth-child(1)': {
            gridColumn: 'span 6 / span 6',
            gridRow: 'span 1 / span 1',
          },

          '.feature-card:nth-child(2)': {
            gridColumn: 'span 6 / span 6',
            gridRow: 'span 1 / span 1',
            gridColumnStart: '7',
          },

          '.feature-card:nth-child(3)': {
            gridColumn: 'span 3 / span 3',
            gridRowStart: '2',
          },

          '.feature-card:nth-child(4)': {
            gridColumn: 'span 3 / span 3',
            gridColumnStart: '4',
            gridRowStart: '2',
          },

          '.feature-card:nth-child(5)': {
            gridColumn: 'span 3 / span 3',
            gridColumnStart: '7',
            gridRowStart: '2',
          },

          '.feature-card:nth-child(6)': {
            gridColumn: 'span 3 / span 3',
            gridColumnStart: '10',
            gridRowStart: '2',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.features-section': {
      '.features-wrap': {
        '.features-cards-grid': {
          '--features-cards-grid-rows': '3',

          '.feature-card:nth-child(1)': {
            gridColumn: 'span 6 / span 6',
            gridRow: 'span 1 / span 1',
          },

          '.feature-card:nth-child(2)': {
            gridColumn: 'span 6 / span 6',
            gridRow: 'span 1 / span 1',
            gridColumnStart: '7',
          },

          '.feature-card:nth-child(3)': {
            gridColumn: 'span 6 / span 6',
            gridRowStart: '2',
          },

          '.feature-card:nth-child(4)': {
            gridColumn: 'span 6 / span 6',
            gridRowStart: '2',
          },

          '.feature-card:nth-child(5)': {
            gridColumn: 'span 6 / span 6',
            gridRowStart: '3',
          },

          '.feature-card:nth-child(6)': {
            gridColumn: 'span 6 / span 6',
            gridRowStart: '3',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.features-section': {
      '.features-wrap': {},
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.features-section': {
      '.features-wrap': {
        '.features-cards-grid': {
          '--features-cards-grid-rows': '6',

          '.feature-card': {
            '&:nth-child(1), &:nth-child(2), &:nth-child(3), &:nth-child(4), &:nth-child(5), &:nth-child(6)': {
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 1 / span 1',
            },
          },
        },
      },
    },
  },
}));

export default FeaturesWrapper;
