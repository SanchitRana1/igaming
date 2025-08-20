import { Box, styled } from '@mui/material';

const GameContainerWrapper = styled(Box)(({ theme }) => ({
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
    minHeight: `calc(100vh - ${theme.spacing(8.125)})`,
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

      button: {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
        backgroundColor: 'transparent',
        border: 'none',
        color: theme.palette.white.main,
        outline: 'none',
        cursor: 'pointer',
        marginBottom: theme.spacing(0.625),
      }
    }
  },

  [theme.breakpoints.down('lg')]: {
    '.game-container': {
      paddingTop: '0'
    }
  },

  [theme.breakpoints.down('md')]: {
    '.game-container': {
      '.game-action-container': {
        display: 'none',
      }
    }
  },
}));

export default GameContainerWrapper;
