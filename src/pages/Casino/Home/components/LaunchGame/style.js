import { Box, styled } from '@mui/material';

const LaunchGameWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: `calc(100dvh - ${theme.spacing(6.375)} - ${theme.spacing(1)})`,
  position: 'relative',

  '& iframe': {
    width: '100%',
    height: '100%',
    border: 'none',
    overflow: 'auto',
    paddingBottom: theme.spacing(2),
  },

  '.game-loader': {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'rgba(0, 0, 0, 0.5)', // Optional: Adds a dark overlay effect
    zIndex: 10, // Ensures the loader is above the game
  },

  [theme.breakpoints.down('md')]: {
    // Changed 'ml' to 'md'
    '@media all and (orientation:portrait)': {
      height: `calc(100dvh - ${theme.spacing(7.875)} - ${theme.spacing(1)})`,
    },
    '@media all and (orientation:landscape)': {
      height: `calc(100dvh - ${theme.spacing(0.5)})`,
    },
  },
}));

export default LaunchGameWrapper;
