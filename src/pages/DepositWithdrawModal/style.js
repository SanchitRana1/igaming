import { Box, styled } from '@mui/material';

const TransactionsModalWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),

  '.qrcode-box': {
    width: 'fit-content',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(0.5),
    margin: `${theme.spacing(1.5)} auto`,
  },
}));

export default TransactionsModalWrapper;
