import { Box, styled } from '@mui/material';

const GameContainerWrapper = styled(Box)(({ theme }) => ({
  '--game-action-width': theme.spacing(2),
  '.game-loader': {
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -1,
    position: 'absolute',
  },

  '.game-container': {
    minHeight: `calc(100dvh - ${theme.spacing(8.125)})`,
    display: 'flex',
    zIndex: 1,
    paddingTop: theme.spacing(1.25),
    position: 'relative',
    scrollMarginTop: theme.spacing(4.375),

    '.iframe-container': {
      width: '100%',
      border: `1px solid rgba(${theme.palette.black.mainOpacity}, 0.35)`,
      borderRadius: theme.spacing(0.25),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },

    '.game-action-container': {
      display: 'flex',
      alignItems: 'flex-start',
      flexDirection: 'column',
      width: 'var(--game-action-width)',

      button: {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
        backgroundColor: 'transparent',
        border: 'none',
        color: theme.palette.white.main,
        outline: 'none',
        cursor: 'pointer',
        marginBottom: theme.spacing(0.625),
      },
    },
  },

  '.tabs-wrapper': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(1.75)} auto`,
  },

  [theme.breakpoints.down('lg')]: {
    '.game-container': {
      paddingTop: '0',
    },
  },

  [theme.breakpoints.down('md')]: {
    '--game-action-width': '0px',
    '.game-container': {
      width: `calc(100% + ${theme.spacing(2)})`,
      minHeight: `calc(100dvh - ${theme.layoutComponent.mobileNavbarHeight} - ${theme.layoutComponent.headerHeightSmall} - ${theme.spacing(2)})`,
      marginLeft: theme.spacing(-1),

      '.game-action-container': {
        display: 'none',
      },
    },
  },
}));

const GamePlayModalWrapper = styled(Box)(({ theme }) => ({
  '.text-box': {
    marginBottom: theme.spacing(0.75),

    '.title-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.125),
      fontWeight: 600,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.25),
    },

    '.para-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,

      '&.para-text-grey': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
      },

      '&:not(:last-child)': {
        marginBottom: theme.spacing(1),
      },
    },
  },

  '.currency-dropdown-box': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',

    '.label-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 600,
      lineHeight: 1.4,
      display: 'flex',
      justifyContent: 'space-between',
      gap: theme.spacing(0.5),
      marginBottom: theme.spacing(0.25),
    },
  },
}));

export { GameContainerWrapper, GamePlayModalWrapper };
