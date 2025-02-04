import { Box, styled } from '@mui/material';

const ErrorComponentWrapper = styled(Box)(({ theme }) => ({
  ".error-message": {
    color: theme.palette.danger.main,
    fontSize: theme.spacing(0.75),
    fontWeight: 500,
    lineHeight: 1.4,
    display: "block",
    marginTop: theme.spacing(0.25),
  }
}));

export default ErrorComponentWrapper;
