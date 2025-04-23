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

  '.fiat-modal-content-wrap': {
    '.dialog-title-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.25),
      fontWeight: 700,
      lineHeight: 1.4,
    },

    '.fiat-modal-content-box': {
      marginTop: theme.spacing(2.25),

      '.selected-currency-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        marginBottom: theme.spacing(1.5),

        span: {
          color: theme.palette.secondary.main,
        },
      },
    },
  },
}));

export default TransactionsModalWrapper;
