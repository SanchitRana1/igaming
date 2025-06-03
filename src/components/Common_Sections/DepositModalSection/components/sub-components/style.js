import { Box, styled } from '@mui/material';

const CommonStyleWrapper = styled(Box)(({ theme }) => ({
  '.multi-currencies-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    marginBottom: theme.spacing(1.5),

    '.MuiChip-root': {
      cursor: 'pointer',
    },
  },

  '.add-currency-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.25),

    '.add-currency-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.3,
    },

    '.add-new-currency-dropdown-box': {
      '.text-btn': {
        color: `${theme.palette.secondary.main} !important`,
      },
    },
  },

  '.custom-input-field-box': {
    marginBottom: theme.spacing(0),

    '.MuiFormControl-root.custom-text-field': {
      '.MuiInputBase-root': {
        backgroundColor: `${theme.palette.oxfordBlue.main} !important`,

        '.MuiOutlinedInput-notchedOutline': {
          borderColor: `${theme.palette.oxfordBlue.main} !important`,
        },
      },
    },
  },

  '.bonus-text-box': {
    width: '100%',
    backgroundColor: `rgba(${theme.palette.warning.lightOpacity}, 0.35)`,
    borderRadius: theme.spacing(0.75),
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    padding: theme.spacing(0.75),

    '.img-box': {
      width: theme.spacing(2.5),
      height: theme.spacing(2.5),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      img: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },

    '.text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.3,

      span: {
        color: theme.palette.warning.light,
        fontWeight: 500,
      },
    },
  },

  '.qr-code-box': {
    width: '100%',
    backgroundColor: theme.palette.white.main,
    borderRadius: theme.spacing(0.75),
    aspectRatio: '1/1',
  },

  '.deposit-address-box': {
    height: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'column',

    '.label-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.25),
    },

    '.address-text': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(0.25),
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.6,
      wordBreak: 'break-all',
      padding: theme.spacing(0.5, 0.75),
      marginBottom: theme.spacing(0.5),
    },

    button: {
      marginTop: 'auto',
    },
  },
}));

const BuyCryptoWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const DepositWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const WithdrawWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const TipWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

export { CommonStyleWrapper, BuyCryptoWrapper, DepositWrapper, WithdrawWrapper, TipWrapper };
