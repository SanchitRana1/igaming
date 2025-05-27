import { Box, styled } from '@mui/material';

const CurrencyNameWrapper = styled(Box)(({ theme }) => ({
  width: 'auto',
  height: theme.spacing(2.5),
  color: theme.palette.warning.main,
  fontSize: theme.spacing(0.75),
  fontWeight: 500,
  lineHeight: 1,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(0.625),

  img: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    objectPosition: 'center',
  },
}));

export default CurrencyNameWrapper;
