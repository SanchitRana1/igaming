import { Box, styled } from '@mui/material';

const LaunchGameWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: `calc(100dvh - ${ theme.spacing(6.375) } - ${ theme.spacing(1) })`,
  '& iframe': {
    width: '100%',
    height: '100%',
    border: 'none',
    overflow: 'auto',
    paddingBottom: theme.spacing(2),
  },
  [ theme.breakpoints.down('ml') ]: {
    '@media all and (orientation:portrait)': {
      height: `calc(100dvh - ${ theme.spacing(7.875) } - ${ theme.spacing(1) })`,
    },
    '@media all and (orientation:landscape)': {
      height: `calc(100dvh - ${ theme.spacing(0.5) })`,
    },
  },
}));

export default LaunchGameWrapper;
