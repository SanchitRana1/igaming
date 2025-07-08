import { Box, styled } from '@mui/material';

const RewardsWrapper = styled(Box)(({ theme }) => ({
  '.rewards-page-wrap': {
    margin: theme.spacing(0),

    '.rewards-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      paddingBottom: theme.spacing(4),
      margin: `${theme.spacing(0)} auto`,

      '.rewards-wrap': {
        '.section-title': {
          color: theme.palette.text.primary,
          fontSize: theme.typography.h6.fontSize,
          fontWeight: theme.typography.fontWeightBold,
          marginBottom: theme.spacing(2),
        },

        '.redeem-code-box': {
          width: '100%',
          maxWidth: 500,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: `${theme.palette.tertiary.main}99`,
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`,
          padding: theme.spacing(1.25, 1.5),
          borderRadius: theme.shape.borderRadius,
          marginBottom: theme.spacing(3),
          boxShadow: `inset 0 0 10px ${theme.palette.primary.main}22`,

          '.input': {
            flex: 1,
            color: theme.palette.text.secondary,
            border: 'none',
            background: 'transparent',
            outline: 'none',
          },

          '.redeem-btn': {
            backgroundColor: theme.palette.primary.main,
            padding: theme.spacing(0.75, 2),
            borderRadius: theme.shape.borderRadius,
            fontWeight: theme.typography.fontWeightMedium,
            cursor: 'pointer',
            color: theme.palette.primary.contrastText,
          },
        },

        '.claimed-rewards-grid': {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: theme.spacing(2),
          marginBottom: theme.spacing(4),

          '.claimed-card': {
            background: `linear-gradient(145deg, ${theme.palette.tertiary.dark}, ${theme.palette.tertiary.main})`,
            boxShadow: `0 4px 20px ${theme.palette.secondary.main}11`,
            padding: theme.spacing(2),
            borderRadius: theme.shape.borderRadius,
            textAlign: 'center',
            fontWeight: theme.typography.fontWeightMedium,
            transition: 'all 0.3s ease',

            '&:hover': {
              transform: 'scale(1.02)',
              boxShadow: `0 8px 30px ${theme.palette.secondary.main}33`,
            },

            '.claimed-label': {
              fontSize: 13,
              color: theme.palette.text.secondary,
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.rewards-page-wrap': {
      '.rewards-section': {
        '.rewards-wrap': {
          '.rewards-banner-box': {
            gap: theme.spacing(1),
            padding: theme.spacing(0, 3),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.rewards-page-wrap': {
      '.rewards-section': {
        '.rewards-wrap': {
          '.rewards-banner-box': {
            gap: theme.spacing(1),
            padding: theme.spacing(0, 1.5),

            '.bg-img-box': {
              borderRadius: theme.spacing(0.625),
            },

            '.text-box': {
              maxWidth: theme.spacing(30),
              gap: theme.spacing(1),
              padding: theme.spacing(2.5, 0, 1.5),

              '.title-text': {
                fontSize: theme.spacing(1.75),
              },

              '.para-text': {
                fontSize: theme.spacing(0.875),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.rewards-page-wrap': {
      '.rewards-section': {
        '.rewards-wrap': {
          '.rewards-banner-box': {
            gap: theme.spacing(0.5),
            padding: theme.spacing(0, 1, 0, 1.5),

            '.text-box': {
              gap: theme.spacing(0.75),
              padding: theme.spacing(2, 0, 1),

              '.title-text': {
                fontSize: theme.spacing(1.125),
              },
            },
          },
        },
      },
    },
  },
}));

export default RewardsWrapper;
