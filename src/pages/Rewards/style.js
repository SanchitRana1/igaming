import { Box, styled } from '@mui/material';

const RewardsWrapper = styled(Box)(({ theme }) => ({
  '.rewards-page-wrap': {
    '.rewards-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: '0 auto',
      padding: theme.spacing(4, 2),

      '.rewards-header': {
        textAlign: 'center',
        padding: theme.spacing(4, 2),
        borderRadius: theme.spacing(2),
        marginBottom: theme.spacing(4),
        background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
        boxShadow: `0 0 30px ${theme.palette.primary.main}33`,
        position: 'relative',
        overflow: 'hidden',

        '::before': {
          content: '""',
          position: 'absolute',
          width: 180,
          height: 180,
          top: -40,
          right: -40,
          background: theme.palette.secondary.main,
          opacity: 0.05,
          borderRadius: '50%',
          filter: 'blur(50px)',
        },

        '.header-title': {
          fontSize: '2rem',
          fontWeight: 800,
          color: theme.palette.common.white,
          marginBottom: theme.spacing(1),
        },

        '.header-subtext': {
          fontSize: theme.typography.body1.fontSize,
          color: theme.palette.grey[300],
          maxWidth: 600,
          margin: '0 auto',
        },
      },

      '.section-title': {
        color: theme.palette.text.primary,
        fontSize: theme.typography.h6.fontSize,
        fontWeight: theme.typography.fontWeightBold,
        marginBottom: theme.spacing(2),
      },

      '.bonuses-grid': {
        '--rewards-grid-number': 4,
        '--rewards-grid-gap': theme.spacing(2),
        display: 'grid',
        gridTemplateColumns: 'repeat(var(--rewards-grid-number), 1fr)',
        gap: 'var(--rewards-grid-gap)',
        marginBottom: theme.spacing(3),

        '.bonus-card': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(2),
          padding: theme.spacing(3),
          textAlign: 'center',
          transition: 'all 0.3s ease',
          boxShadow: '0 0 0 transparent',

          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: `0 10px 20px ${theme.palette.primary.main}33`,
          },

          img: {
            height: 70,
            marginBottom: theme.spacing(2),
          },

          '.bonus-label': {
            color: theme.palette.text.primary,
            fontWeight: 600,
            fontSize: '1rem',
          },

          button: {
            marginTop: theme.spacing(2),
            fontWeight: 600,
            fontSize: '0.875rem',
            background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            color: theme.palette.common.white,
            boxShadow: `0 4px 12px ${theme.palette.primary.main}55`,
          },
        },
      },

      '.vip-bonus-box': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: theme.spacing(2),
        marginBottom: theme.spacing(3),

        '> div': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.shape.borderRadius,
          padding: theme.spacing(3),
          color: theme.palette.text.primary,

          '.vip-progress-bar': {
            marginTop: theme.spacing(1),
            height: 10,
            backgroundColor: theme.palette.grey[800],
            borderRadius: 5,

            '.vip-progress-fill': {
              width: '20%',
              height: '100%',
              background: `linear-gradient(to right, ${theme.palette.success.dark}, ${theme.palette.success.main})`,
              animation: 'vip-progress-anim 2s ease-in-out forwards',
              borderRadius: 5,
            },
          },

          '.vip-highlight': {
            color: theme.palette.success.light,
            fontWeight: theme.typography.fontWeightMedium,
            marginBottom: theme.spacing(1),
          },

          ul: {
            color: theme.palette.text.secondary,
            marginTop: theme.spacing(1.25),
            paddingLeft: theme.spacing(2.5),
            lineHeight: 1.6,
          },
        },
      },

      '@keyframes vip-progress-anim': {
        from: { width: 0 },
        to: { width: '20%' },
      },

      '.redeem-code-box': {
        width: '100%',
        maxWidth: theme.spacing(45),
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

      '.reward-calendar': {
        backgroundColor: theme.palette.tertiary.main,
        padding: theme.spacing(2),
        borderRadius: theme.shape.borderRadius,
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: theme.spacing(1.5),
        marginBottom: theme.spacing(3),

        '.calendar-item': {
          backgroundColor: theme.palette.background.paper,
          borderRadius: theme.spacing(1.5),
          textAlign: 'center',
          padding: theme.spacing(2),
          fontSize: theme.typography.body2.fontSize,
          color: theme.palette.text.primary,
          transition: 'transform 0.2s ease',
          boxShadow: '0 0 0 transparent',

          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: `0 6px 15px ${theme.palette.primary.main}22`,
          },

          img: {
            height: 50,
            marginBottom: theme.spacing(1),
          },

          button: {
            marginTop: theme.spacing(1),
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            fontSize: 12,
          },
        },
      },

      '.claimed-rewards-grid': {
        '--claimed-grid-number': 3,
        '--claimed-grid-gap': theme.spacing(2),
        display: 'grid',
        gridTemplateColumns: 'repeat(var(--claimed-grid-number), 1fr)',
        gap: 'var(--claimed-grid-gap)',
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

  // Responsive adjustments
  [theme.breakpoints.down('xl')]: {
    '.bonuses-grid': { '--rewards-grid-number': 3 },
    '.vip-bonus-box': { gridTemplateColumns: '1fr' },
  },
  [theme.breakpoints.down('md')]: {
    '.bonuses-grid': { '--rewards-grid-number': 2 },
    '.claimed-rewards-grid': { '--claimed-grid-number': 2 },
    '.reward-calendar': { gridTemplateColumns: 'repeat(3, 1fr)' },
  },
  [theme.breakpoints.down('sm')]: {
    '.bonuses-grid': { '--rewards-grid-number': 1 },
    '.claimed-rewards-grid': { '--claimed-grid-number': 1 },
    '.reward-calendar': { gridTemplateColumns: 'repeat(2, 1fr)' },
  },
}));

export default RewardsWrapper;
