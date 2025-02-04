import { Box, styled } from '@mui/material';

const CasinoWrapper = styled(Box)(({ theme }) => ({
  '& .games-heading-box': {
    display: 'flex',
    alignItems: 'flex-end',
    gap: theme.spacing(1.188),
    marginBottom: theme.spacing(0.75),
    '& .MuiTypography-root, & .MuiTypography-h2': {
      fontFamily: 'IBM Plex Sans',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(0.875),
      fontWeight: '700',
      lineHeight: theme.spacing(1.138),
      letterSpacing: theme.spacing(0.031),
      textTransform: 'uppercase',
    },
  },
  '& .game-card-grid-wrap': {
    display: 'grid',
    gridTemplateColumns: 'repeat(8, 1fr)',
    gap: theme.spacing(1.125),
    paddingTop: theme.spacing(0.625),
  },
  [ theme.breakpoints.down('xl') ]: {
    '& .game-card-grid-wrap': {
      gridTemplateColumns: 'repeat(6, 1fr)',
    },
  },
  [ theme.breakpoints.down('lg') ]: {
    '& .game-card-grid-wrap': {
      gridTemplateColumns: 'repeat(5, 1fr)',
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .game-card-grid-wrap': {
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: theme.spacing(1),
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .game-card-grid-wrap': {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .game-card-grid-wrap': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  },
}));

const LoadMoreLoaderWrapper = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginTop: theme.spacing(1.25),
  '& .MuiCircularProgress-root': {
    color: theme.palette.button.main,
  },
}));

const InitialLoaderWrapper = styled(Box)(({ theme }) => ({
  '& .MuiCircularProgress-root': {
    color: theme.palette.button.main,
  },
}));

const CasinoObserverTargetWrapper = styled(Box)(() => ({
  marginTop: '150px',
}));

export { CasinoWrapper, LoadMoreLoaderWrapper, InitialLoaderWrapper, CasinoObserverTargetWrapper };
