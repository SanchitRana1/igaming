import { Box, styled } from '@mui/material';

const BreadcrumbsWrapper = styled(Box)(({ theme }) => ({
  width: 'fit-content',

  '.breadcrumbs-box': {
    '.MuiBreadcrumbs-ol': {
      minHeight: theme.spacing(2.5),
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(0.25),
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',

      li: {
        minHeight: theme.spacing(2.5),
        borderRadius: theme.spacing(0.25),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.4,
        textTransform: 'capitalize',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(0.625),
        padding: theme.spacing(0.375, 0.5),

        '&.MuiBreadcrumbs-li': {
          '.MuiLink-root, .MuiTypography-root': {
            minHeight: theme.spacing(1.5),
            borderRadius: theme.spacing(0.25),
            color: theme.palette.white.main,
            textDecoration: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: theme.spacing(0.625),
            padding: theme.spacing(0.125, 0.5),
            transition: '200ms all ease-in-out',
          },

          '.MuiLink-root': {
            backgroundColor: theme.palette.indigoRainbow.main,

            '&:hover:not(:disabled)': {
              backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.2)`,
            },
          },

          '.MuiTypography-root:not(.MuiLink-root)': {
            minHeight: 'unset',
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            padding: theme.spacing(0),
          },
        },

        '&.MuiBreadcrumbs-separator': {
          minHeight: 'unset',
          padding: theme.spacing(0.25, 0),
          margin: `auto ${theme.spacing(0)}`,

          svg: {
            width: theme.spacing(0.75),
            minWidth: theme.spacing(0.75),
            height: theme.spacing(0.75),
            fill: theme.palette.white.main,
          },
        },

        '.MuiButtonBase-root': {
          width: 'fit-content',
          minHeight: theme.spacing(1.5),
          backgroundColor: theme.palette.indigoRainbow.main,
          borderRadius: theme.spacing(0.25),
          fontSize: theme.spacing(0.625),
          fontWeight: 600,
          lineHeight: 1.2,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          padding: theme.spacing(0.25, 0.5),
          margin: `auto ${theme.spacing(0)}`,
          transition: '200ms all ease-in-out',

          '.MuiSvgIcon-root': {
            width: theme.spacing(0.75),
            height: theme.spacing(0.75),
            fill: theme.palette.white.main,
            transform: 'scale(1.5)',
            transition: '200ms all ease-in-out',
          },

          '&:hover:not(:disabled)': {
            backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.2)`,
            // transform: 'scale(0.95)',
          },

          '&:active:not(:disabled)': {
            transform: 'scale(0.9)',
          },

          '&:disabled': {
            opacity: 0.5,
            cursor: 'not-allowed',
          },
        },
      },
    },
  },

  '&.mobile-only': {
    // width: '100%',
    maxWidth: 'calc(100% - 40px)',
    overflow: 'hidden',

    '.breadcrumbs-box': {
      overflow: 'hidden',

      '.MuiBreadcrumbs-ol': {
        flexWrap: 'nowrap',

        'li.MuiBreadcrumbs-li': {
          overflow: 'hidden',

          '.MuiTypography-root': {
            display: 'block',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {},
}));

export default BreadcrumbsWrapper;
