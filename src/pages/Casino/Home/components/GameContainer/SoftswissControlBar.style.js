import { Box, styled } from '@mui/material';

const SoftswissControlBarWrapper = styled(Box)(({ theme }) => ({
  width: 'calc(100% - var(--game-action-width))',
  display: 'flex',
  alignItems: 'center',
  height: theme.spacing(4),
  justifyContent: 'space-between',
  // gap: theme.spacing(1),
  // marginTop: theme.spacing(1.25),
  marginBottom: theme.spacing(1),
  padding: theme.spacing(0.75, 1.25),
  borderTop: `1px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.25)`,
  borderBottomLeftRadius: theme.spacing(0.5),
  borderBottomRightRadius: theme.spacing(0.5),
  backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.04)`,
  position: 'relative',
  zIndex: 2,
  pointerEvents: 'auto',

  '.control-actions': {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(0.75),

    '.control-btn': {
      display: 'inline-flex',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      padding: theme.spacing(0.375, 0.75),
      borderRadius: theme.spacing(0.5),
      border: `0px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.35)`,
      background: 'transparent',
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 600,
      lineHeight: 1.2,
      cursor: 'pointer',
      transition: 'all 200ms ease-in-out',
      minHeight: theme.spacing(1.75),

      '&:hover:not(:disabled)': {
        backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.08)`,
      },

      '&:disabled': {
        opacity: 0.6,
        cursor: 'not-allowed',
      },

      svg: {
        width: theme.spacing(0.875),
        height: theme.spacing(0.875),
        fill: 'currentColor',
      },

      '.control-label': {
        whiteSpace: 'nowrap',
      },

      '&:focus-visible': {
        outline: `2px solid ${theme.palette.secondary.main}`,
        outlineOffset: theme.spacing(0.125),
      },

      '&.favourite-btn.is-favourite': {
        borderColor: theme.palette.secondary.main,
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.oxfordBlue.main,
      },
    },
  },

  '.brand-logo': {
    opacity: 0.5,
    flex: '0 0 auto',
    margin: `0 ${theme.spacing(1)}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',

    img: {
      height: theme.spacing(2),
      width: 'auto',
      objectFit: 'contain',
    },
  },

  '.control-toggle': {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    // marginLeft: 'auto',

    '.mode-label': {
      fontSize: theme.spacing(0.75),
      fontWeight: 600,
      color: `rgba(${theme.palette.white.mainOpacity}, 0.85)`,
    },

    '.toggle-group': {
      display: 'inline-flex',
      alignItems: 'center',
      padding: theme.spacing(0.125),
      borderRadius: theme.spacing(0.5),
      border: `1px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.25)`,
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.05)`,

      '.toggle-btn': {
        border: 'none',
        background: 'transparent',
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 600,
        padding: theme.spacing(0.375, 0.875),
        borderRadius: theme.spacing(0.375),
        cursor: 'pointer',
        transition: 'all 200ms ease-in-out',

        '&.active': {
          backgroundColor: theme.palette.secondary.main,
          color: theme.palette.oxfordBlue.main,
        },

        '&.disabled': {
          opacity: 0.65,
        },

        '&:disabled': {
          cursor: 'not-allowed',
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    width: `calc(100% + ${theme.spacing(2)})`,
    marginLeft: theme.spacing(-1),
    flexWrap: 'nowrap',
    alignItems: 'center',
    // gap: theme.spacing(0.5),

    '.control-actions': {
      flexBasis: 'auto',
      flexGrow: 0,
      gap: theme.spacing(0.5),
    },

    '.brand-logo': {
      order: 0,
      width: 'auto',
      margin: `0 ${theme.spacing(0.75)}`,
      img: {
        height: theme.spacing(2),
      },
    },

    '.control-toggle': {
      flexBasis: 'auto',
      width: 'auto',
      justifyContent: 'flex-end',
      gap: theme.spacing(0.5),

      '.mode-label': {
        display: 'none',
      },
    },
  },
}));

export default SoftswissControlBarWrapper;
