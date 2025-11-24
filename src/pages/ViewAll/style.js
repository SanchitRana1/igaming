import { Box, styled } from '@mui/material';

const ViewAllWrapper = styled(Box)(({ theme }) => ({
  '.view-all-page-wrap': {
    margin: theme.spacing(0),

    '.view-all-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.view-all-wrap': {
        '.games-grid-wrap': {
          '.games-grid-box': {
            '--games-grid-number': 8,
            '--games-grid-gap': theme.spacing(0.75),
            display: 'grid',
            gridTemplateColumns: 'repeat(var(--games-grid-number), 1fr)',
            gap: 'var(--games-grid-gap)',
            margin: `${theme.spacing(2)} auto`,
          },
          '.game-loader': {
            gridColumn: '1 / -1',
            display: 'grid',
            placeItems: 'center',
            // minHeight: '200px',
            width: '100%',
          },

          '.load-more-btn-box': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            gap: theme.spacing(1),
            margin: `${theme.spacing(2)} auto`,

            '.display-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
            },
          },
        },

        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xxl')]: {
    '.view-all-page-wrap': {
      '.view-all-section': {
        '.view-all-wrap': {
          '.games-grid-wrap': {
            '.games-grid-box': {
              '--games-grid-number': 8,
              '--games-grid-gap': theme.spacing(0.75),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.view-all-page-wrap': {
      '.view-all-section': {
        '.view-all-wrap': {
          '.games-grid-wrap': {
            '.games-grid-box': {
              '--games-grid-number': 7,
              '--games-grid-gap': theme.spacing(0.75),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.view-all-page-wrap': {
      '.view-all-section': {
        '.view-all-wrap': {
          '.games-grid-wrap': {
            '.games-grid-box': {
              '--games-grid-number': 6,
              '--games-grid-gap': theme.spacing(0.5),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.view-all-page-wrap': {
      '.view-all-section': {
        '.view-all-wrap': {
          '.games-grid-wrap': {
            '.games-grid-box': {
              '--games-grid-number': 5,
              '--games-grid-gap': theme.spacing(0.5),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.view-all-page-wrap': {
      '.view-all-section': {
        '.view-all-wrap': {
          '.games-grid-wrap': {
            '.games-grid-box': {
              '--games-grid-number': 4,
              '--games-grid-gap': theme.spacing(0.5),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.view-all-page-wrap': {
      '.view-all-section': {
        '.view-all-wrap': {
          '.games-grid-wrap': {
            '.games-grid-box': {
              '--games-grid-number': 3,
              '--games-grid-gap': theme.spacing(0.375),
            },
          },
        },
      },
    },
  },
}));

export default ViewAllWrapper;
