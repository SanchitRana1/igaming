import { Box, styled } from '@mui/material';

const PageLayoutWrapper = styled(Box)(({ theme }) => ({
  minHeight: '100dvh',
  paddingTop: theme.spacing(6.375),
  paddingLeft: theme.spacing(4.625),
  paddingBottom: theme.spacing(4),
  transition: '100ms all',
  '&.side-navbar-expand': {
    paddingLeft: theme.spacing(13.75),
    transition: '100ms all',
    paddingBottom: theme.spacing(0),
  },
  '& .main-content-holder': {
    minHeight: `calc(100dvh - ${ theme.spacing(6.375) })`,
    padding: theme.spacing(0, 1.75),
  },
  [ theme.breakpoints.down('ml') ]: {
    paddingTop: theme.spacing(6.875),
    paddingLeft: theme.spacing(0),
    '&.side-navbar-expand': {
      paddingLeft: theme.spacing(0),
    },
    '& .main-content-holder': {
      minHeight: `calc(100dvh - ${ theme.spacing(6.875) })`,
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .main-content-holder': {
      padding: theme.spacing(0, 1),
    },
  },
}));

export default PageLayoutWrapper;
