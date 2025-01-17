import { Box, styled } from '@mui/material';

const PasswordResetWrapper = styled(Box)(({ theme }) => ({
  '& .reset-password-wrap': {
    width: '100%',
    maxWidth: theme.spacing(42),
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  '& .heading-text': {
    fontFamily: 'Aeonik-Bold',
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(2),
    lineHeight: theme.spacing(2.25),
    textTransform: 'capitalize',
    marginBottom: theme.spacing(2),
  },
}));

export default PasswordResetWrapper;
