import { Box, styled } from '@mui/material';

const PageNotFoundWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '80dvh',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  '& .loader-box': {
    width: '100%',
    maxWidth: theme.spacing(40),
    height: '100%',
    maxHeight: theme.spacing(40),
  },
}));

export default PageNotFoundWrapper;
