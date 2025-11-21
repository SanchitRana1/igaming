import { Box, styled } from '@mui/material';

const PageNotFoundWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  minHeight: '80dvh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(6, 2),
  '& .card': {
    width: '100%',
    maxWidth: 760,
    padding: theme.spacing(6),
    borderRadius: theme.shape.borderRadius,
    boxShadow: '0px 0px 70px 7px rgba(85, 156, 255, 0.6)',
    // background: 'linear-gradient(180deg, rgba(82, 79, 79, 0.02), rgba(255, 255, 255, 0.01))',
    textAlign: 'center',
    color: theme.palette.common.white,
  },
  '& .error-code': {
    fontSize: 120,
    fontWeight: 800,
    lineHeight: 1,
    marginBottom: theme.spacing(1),
    color: theme.palette.primary.main,
  },
  '& .title': {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: theme.spacing(1),
  },
  '& .desc': {
    color: theme.palette.grey[300],
    marginBottom: theme.spacing(3),
  },
  '& .actions': {
    display: 'flex',
    gap: theme.spacing(2),
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  '& .btn-primary': {
    padding: theme.spacing(1.25, 3),
    boxShadow: 'none',
  },
  '& .btn-secondary': {
    padding: theme.spacing(1.25, 3),
    borderColor: 'rgba(255,255,255,0.12)',
    color: theme.palette.common.white,
  },
}));

export default PageNotFoundWrapper;
