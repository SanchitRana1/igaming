import { Box, styled } from '@mui/material';

const WalletListWrapper = styled(Box)(({ theme }) => ({
  color: theme.palette.text.primary,

  '.wallet-balance-summary': {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(1.75),

    '.wallet-balance-card': {
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.75),
      flex: 1,
      padding: theme.spacing(1),

      '.label-text': {
        // color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        color: `rgba(${theme.palette.brightGray.mainOpacity})`,
        fontSize: theme.spacing(0.75),
        fontWeight: 600,
        display: 'block',
      },

      '.amount-text': {
        fontWeight: 600,
        color: theme.palette.success.light,
        fontSize: theme.spacing(0.875),
        display: 'block',
      },
    },
  },

  '.wallet-controls': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: theme.spacing(1),
  },

  '.wallet-section': {
    '&:not(:last-child)': {
      marginBottom: theme.spacing(1),
    },

    '.wallet-section-title': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 600,
      lineHeight: 1.4,
      display: 'flex',
      justifyContent: 'space-between',
      gap: theme.spacing(0.5),
      marginBottom: theme.spacing(0.25),
    },
  },

  [theme.breakpoints.down('lg')]: {
    marginBottom: theme.spacing(1.25),
  },

  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(1),
  },
}));

export default WalletListWrapper;
