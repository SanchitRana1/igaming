import { Button, IconButton, styled } from '@mui/material';

const ButtonWrapper = styled(Button)(({ theme }) => ({
  minWidth: 'unset !important',
  minHeight: `${theme.spacing(2.5)} !important`,
  border: `1px solid transparent !important`,
  borderRadius: `${theme.spacing(0.25)} !important`,
  fontFamily: '"Lexend", serif !important',
  fontSize: `${theme.spacing(0.875)} !important`,
  fontWeight: `600 !important`,
  lineHeight: `1.2 !important`,
  textTransform: 'capitalize !important',
  textDecoration: 'none !important',
  display: 'flex !important',
  justifyContent: 'center !important',
  alignItems: 'center !important',
  cursor: 'pointer !important',
  overflow: 'hidden !important',
  padding: `${theme.spacing(0.5, 1.5)} !important`,
  position: 'relative !important',
  transition: '200ms all ease-in-out !important',

  '.MuiButton-icon': {
    transition: '200ms all ease-in-out !important',

    '&.MuiButton-startIcon': {
      marginLeft: `${theme.spacing(0)} !important`,
      marginRight: `${theme.spacing(0.5)} !important`,
    },

    '&.MuiButton-endIcon': {
      marginLeft: `${theme.spacing(0.5)} !important`,
      marginRight: `${theme.spacing(0)} !important`,
    },

    'svg, img': {
      width: `${theme.spacing(1)} !important`,
      minWidth: `${theme.spacing(1)} !important`,
      height: `${theme.spacing(1)} !important`,
      transition: '200ms all ease-in-out !important',
    },

    '.MuiBadge-root': {
      fontSize: `${theme.spacing(1)}`,

      '.MuiBadge-badge': {
        minWidth: `${theme.spacing(1.125)} !important`,
        height: `${theme.spacing(1.125)} !important`,
        backgroundColor: `${theme.palette.secondary.main} !important`,
        color: `${theme.palette.oxfordBlue.main} !important`,
        padding: `${theme.spacing(0, 0.25)} !important`,
        position: 'static !important',
        transform: 'unset !important',
      },
    },
  },

  // PRIMARY BUTTON START
  '&.primary-btn': {
    '--primary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.primary.main} !important`,
    color: 'var(--primary-btn-text) !important',

    svg: {
      fill: 'var(--primary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.primary.dark} !important`,
    },
  },

  // SECONDARY BUTTON START
  '&.secondary-btn': {
    '--secondary-btn-text': `${theme.palette.oxfordBlue.main} !important`,
    backgroundColor: `${theme.palette.freshMint.main} !important`,
    color: 'var(--secondary-btn-text) !important',

    svg: {
      fill: 'var(--secondary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.freshMint.main} !important`,
    },
  },

  // TERTIARY BUTTON START
  '&.tertiary-btn': {
    '--tertiary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.tertiary.main} !important`,
    color: 'var(--tertiary-btn-text) !important',

    svg: {
      fill: 'var(--tertiary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.tertiary.dark} !important`,
    },
  },

  // QUATERNARY BUTTON START
  '&.quaternary-btn': {
    '--quaternary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.cetaceanBlue.main} !important`,
    color: 'var(--quaternary-btn-text) !important',

    svg: {
      fill: 'var(--quaternary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.richBlack.main} !important`,
    },
  },

  // Danger BUTTON START
  '&.danger-btn': {
    '--danger-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.error.dark} !important`,
    color: 'var(--danger-btn-text) !important',

    svg: {
      fill: 'var(--danger-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.error.main} !important`,
    },
  },

  // TEXT BUTTON START
  '&.text-btn': {
    '--text-btn-text': `${theme.palette.white.main} !important`,
    minHeight: 'unset !important',
    backgroundColor: 'transparent !important',
    color: 'var(--text-btn-text) !important',
    padding: `${theme.spacing(0.125, 0.375)} !important`,

    svg: {
      fill: 'var(--text-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2) !important`,
    },

    '&.toggle-active': {
      color: `${theme.palette.white.main} !important`,
    },

    '&.toggle-inactive': {
      color: `${theme.palette.coolGrey.main} !important`,
    },
  },

  // OUTLINE BUTTON START
  '&.outline-btn': {
    '--outline-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: 'transparent !important',
    borderColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.25) !important`,
    color: 'var(--outline-btn-text) !important',

    svg: {
      fill: 'var(--outline-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2) !important`,
    },
  },

  // DEFAULT BUTTON START
  '&.default-btn': {
    '--default-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: 'transparent !important',
    color: 'var(--default-btn-text) !important',

    svg: {
      fill: 'var(--default-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2) !important`,
    },
  },

  'svg.dropdown-icon': {
    width: `${theme.spacing(0.625)} !important`,
    height: `${theme.spacing(0.625)} !important`,
    fill: `${theme.palette.coolGrey.main} !important`,
    marginLeft: `${theme.spacing(0.625)} !important`,
    transition: '200ms all ease-in-out !important',
  },

  // '&:hover:not(:disabled)': {
  //   transform: 'scale(0.95) !important',
  // },

  '&:active:not(:disabled)': {
    transform: 'scale(0.9) !important',
  },

  '&:disabled': {
    opacity: `0.5 !important`,
    cursor: 'not-allowed !important',
    pointerEvents: 'all !important',
  },

  [theme.breakpoints.down('md')]: {
    minHeight: `${theme.spacing(2.5)} !important`,
    padding: `${theme.spacing(0.5, 1.125)} !important`,
  },

  '&.odds-btn': {
    '--quaternary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.cetaceanBlue.main} !important`,
    color: 'var(--quaternary-btn-text) !important',

    svg: {
      fill: 'var(--quaternary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.35) !important`,
    },
  },

  '&::before': {
    content: "''",
    width: theme.spacing(0),
    height: theme.spacing(0),
    border: '8px solid transparent',
    position: 'absolute',
    right: theme.spacing(0.75),
    animation: '1s ease-out forwards infinite',
    animationDuration: '1s',
    animationTimingFunction: 'ease-out',
    animationFillMode: 'forwards',
    animationIterationCount: 'infinite',
  },

  '&.animation-green': {
    '&::before': {
      borderBottomColor: theme.palette.success.main,
      animationName: 'moveUpFade',

      '@keyframes moveUpFade': {
        '0%': {
          opacity: 1,
          bottom: '20%',
        },

        '25%': {
          opacity: 1,
          bottom: '20%',
        },

        '100%': {
          opacity: 0,
          bottom: '70%',
        },
      },
    },
  },

  '&.animation-red': {
    overflow: 'hidden',

    '&::before': {
      borderTopColor: theme.palette.danger.main,
      animationName: 'moveDownFade',

      '@keyframes moveDownFade': {
        '0%': {
          opacity: 1,
          top: '20%',
        },

        '25%': {
          opacity: 1,
          top: '20%',
        },

        '100%': {
          opacity: 0,
          top: '70%',
        },
      },
    },
  },

  '&.quick-amount-btn.active': {
    backgroundColor: `${theme.palette.secondary.main} !important`,
    color: `${theme.palette.black.main} !important`,

    svg: {
      fill: `${theme.palette.black.main} !important`,
    },
  },

  '@keyframes blink': {
    '0%': {
      opacity: 0,
    },
    '49%': {
      opacity: 0,
    },
    '99%': {
      opacity: 1,
    },
    '100%': {
      opacity: 0,
    },
  },
}));

const IconButtonWrapper = styled(IconButton)(({ theme }) => ({
  width: `${theme.spacing(2.5)} !important`,
  minWidth: `${theme.spacing(2.5)} !important`,
  height: `${theme.spacing(2.5)} !important`,
  border: `0 !important`,
  borderRadius: '100% !important',
  textDecoration: 'none !important',
  display: 'flex !important',
  justifyContent: 'center !important',
  alignItems: 'center !important',
  cursor: 'pointer !important',
  overflow: 'hidden !important',
  padding: `${theme.spacing(0.625)} !important`,
  position: 'relative !important',
  transition: '200ms all ease-in-out !important',

  'svg, img': {
    width: `${theme.spacing(1)} !important`,
    height: `${theme.spacing(1)} !important`,
    transition: '200ms all ease-in-out !important',
  },

  // ICON PRIMARY BUTTON START
  '&.icon-primary-btn': {
    '--primary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.primary.main} !important`,
    color: 'var(--primary-btn-text) !important',

    svg: {
      fill: 'var(--primary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.primary.dark} !important`,
    },
  },

  // ICON SECONDARY BUTTON START
  '&.icon-secondary-btn': {
    '--secondary-btn-text': `${theme.palette.oxfordBlue.main} !important`,
    backgroundColor: `${theme.palette.secondary.main} !important`,
    color: 'var(--secondary-btn-text) !important',

    svg: {
      fill: 'var(--secondary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.secondary.dark} !important`,
    },
  },

  // ICON TERTIARY BUTTON START
  '&.icon-tertiary-btn': {
    '--tertiary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.tertiary.main} !important`,
    color: 'var(--tertiary-btn-text) !important',

    svg: {
      fill: 'var(--tertiary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.tertiary.dark} !important`,
    },
  },

  // ICON QUATERNARY BUTTON START
  '&.icon-quaternary-btn': {
    '--quaternary-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: `${theme.palette.cetaceanBlue.main} !important`,
    color: 'var(--quaternary-btn-text) !important',

    svg: {
      fill: 'var(--quaternary-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `${theme.palette.richBlack.main} !important`,
    },
  },

  // ICON OUTLINE BUTTON START
  '&.outline-btn': {
    '--outline-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: 'transparent !important',
    borderColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.25) !important`,
    color: 'var(--outline-btn-text) !important',

    svg: {
      fill: 'var(--outline-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2) !important`,
    },
  },

  // ICON DEFAULT BUTTON START
  '&.icon-default-btn': {
    '--default-btn-text': `${theme.palette.white.main} !important`,
    backgroundColor: 'transparent !important',
    color: 'var(--default-btn-text) !important',

    svg: {
      fill: 'var(--default-btn-text) !important',
    },

    '&:hover': {
      backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2) !important`,
    },
  },

  // '&:hover:not(:disabled)': {
  //   transform: 'scale(0.95) !important',
  // },

  '&:active:not(:disabled)': {
    transform: 'scale(0.9) !important',
  },

  '&:disabled': {
    opacity: `0.5 !important`,
    cursor: 'not-allowed !important',
    pointerEvents: 'all !important',
  },

  [theme.breakpoints.down('md')]: {
    width: `${theme.spacing(2.5)} !important`,
    minWidth: `${theme.spacing(2.5)} !important`,
    height: `${theme.spacing(2.5)} !important`,
    padding: `${theme.spacing(0.625)} !important`,
  },
}));

export { ButtonWrapper, IconButtonWrapper };
