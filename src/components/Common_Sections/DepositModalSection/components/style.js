import { Box, styled } from '@mui/material';

const CryptoTabContentWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const FiatTabContentWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const TipTabContentWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

export { CryptoTabContentWrapper, FiatTabContentWrapper, TipTabContentWrapper };
