import { Box, styled } from '@mui/material';

const ErrorBoundaryWrapper = styled(Box)(() => ({
  right: '50%',
  bottom: '50%',
  transform: 'translate(50%,0%)',
  position: 'absolute',
  '& .content': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '& .MuiButtonBase-root': {
      marginTop: '40px',
      width: '60%',
    },
  },
}));

export default ErrorBoundaryWrapper;
