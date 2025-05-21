import { Box, styled } from '@mui/material';

const TransactionWrapper = styled(Box)(({ theme }) => ({
  '.MuiList-root.transactions-list': {
    padding: theme.spacing(0),

    '.transaction-accordion': {
      marginBottom: theme.spacing(1.5),
      borderRadius: theme.spacing(1),
      boxShadow: '0 1px 6px rgba(0, 0, 0, 0.05)',
      backgroundColor: theme.palette.tertiary.main,
      '&::before': { display: 'none' },
    },

    '.accordion-summary': {
      padding: theme.spacing(1.5, 2),
      minHeight: '48px !important',

      '.MuiAccordionSummary-content': {
        margin: 0,
      },
    },

    '.transaction-summary': {
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      width: '100%',
      gap: theme.spacing(1.5),

      [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        alignItems: 'flex-start',
      },
    },

    '.summary-left': {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
      minWidth: 180,
      flex: 1,

      '.status-text': {
        color: theme.palette.white.main,
        fontWeight: 600,
        fontSize: '15px',
        lineHeight: 1.4,
      },

      '.time-text': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.6)`,
        fontSize: '13px',
        fontWeight: 400,
        lineHeight: 1.4,
      },

      [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        alignItems: 'flex-start',
      },
    },

    '.summary-center, .summary-right': {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),

      p: {
        fontSize: '14px',
        fontWeight: 500,
        color: theme.palette.white.main,
      },

      img: {
        width: theme.spacing(2.5),
        height: theme.spacing(2.5),
        objectFit: 'contain',
      },

      [theme.breakpoints.down('sm')]: {
        paddingTop: theme.spacing(1),
      },
    },

    '.summary-right': {
      textAlign: 'right',
      minWidth: 140,
      flexDirection: 'column',
      alignItems: 'flex-end',

      p: {
        fontSize: '14px',
        fontWeight: 500,
        color: theme.palette.white.main,
      },

      '.settlement-status': {
        fontSize: '13px',
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.6)`,
        fontWeight: 400,
      },

      [theme.breakpoints.down('sm')]: {
        alignItems: 'flex-start',
        textAlign: 'left',
      },
    },

    '.accordion-details': {
      padding: theme.spacing(2),
    },

    '.bets-section': {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(2),
    },

    '.bet-card': {
      padding: theme.spacing(2),
      border: `1px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.1)`,
      borderRadius: theme.spacing(1),
      backgroundColor: theme.palette.tertiary.main,
    },

    '.bet-top': {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
      marginBottom: theme.spacing(1),

      '.img-box': {
        width: theme.spacing(3),
        height: theme.spacing(3),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.palette.secondary.main,
        borderRadius: '50%',
        color: theme.palette.white.main,
        fontSize: '13px',
        fontWeight: 600,
      },

      '.sport-name': {
        color: theme.palette.white.main,
        fontSize: '14px',
        fontWeight: 500,
      },
    },

    '.bet-content': {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.75),

      '.odd-line': {
        fontSize: '15px',
        fontWeight: 600,
        color: theme.palette.white.main,
      },

      '.meta': {
        fontSize: '13px',
        fontWeight: 400,
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.6)`,
        lineHeight: 1.4,
      },
    },
  },

  '.loading-box': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 150,
  },

  '.no-bets-text': {
    padding: theme.spacing(2),
    color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.7)`,
    fontSize: '14px',
    fontWeight: 400,
    textAlign: 'center',
  },
}));

export default TransactionWrapper;
