import { Box, styled } from '@mui/material';

const ErrorComponentWrapper = styled(Box)(({ theme }) => ({
  '.error-message': {
    color: theme.palette.danger.main,
    fontSize: theme.spacing(0.75),
    fontWeight: 400,
    lineHeight: 1.4,
    display: 'block',
    marginTop: theme.spacing(0.25),
  },
}));

const CustomErrorComponentWrapper = styled(Box)(({ theme }) => ({
  '.custom-error-message': {
    color: theme.palette.danger.main,
    fontSize: theme.spacing(0.875),
    fontWeight: 400,
    lineHeight: 1.4,
    display: 'block',
    margin: theme.spacing(1, 0),
  },
}));

export { CustomErrorComponentWrapper, ErrorComponentWrapper };
