import { Box, styled } from '@mui/material';

export const ChatboxWrapper = styled(Box)(() => ({
  position: 'fixed',
  bottom: 80,
  right: 24,
  zIndex: 1000,

  '.chatbox-wrap': {
    width: 380,
    height: 620,
    background: 'linear-gradient(180deg, #0d1a3b 0%, #0a1129 100%)',
    borderRadius: 16,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s ease',
    position: 'relative',

    '&.chatbox-expand': {
      height: '90vh',
    },
  },

  '.tabs-nav-wrap': {
    backgroundColor: '#091737',
    padding: '10px 16px',
    borderBottom: '1px solid #1a2d52',

    '.MuiTabs-root': {
      minHeight: 0,

      '.MuiTab-root': {
        minWidth: '50%',
        fontSize: 14,
        fontWeight: 600,
        color: '#aaa',
        padding: '6px 0',
        borderRadius: 12,

        '&.Mui-selected': {
          color: '#fff',
          background: '#272f51',
        },
      },

      '.MuiTabs-indicator': {
        display: 'none',
      },
    },
  },

  '.tab-content-wrap': {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    padding: 12,
  },

  '.setting-btn, .toggle-btn, .close-btn': {
    position: 'absolute',
    top: 12,
    color: 'white',
    zIndex: 2,
  },

  '.setting-btn': {
    right: 48,
  },

  '.toggle-btn': {
    right: 80,
  },

  '.close-btn': {
    right: 16,
  },
}));

export const BetslipContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
}));

export const BetslipTypeTabs = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-around',
  padding: 10,
  backgroundColor: '#0f1f3d',
  borderRadius: 8,
  marginBottom: 10,

  '.tab': {
    flex: 1,
    textAlign: 'center',
    padding: '8px 0',
    borderRadius: 12,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    color: '#b2bcd1',

    '&.active': {
      backgroundColor: '#5d5fef',
      color: '#fff',
    },
  },
}));

export const BetCard = styled(Box)(() => ({
  backgroundColor: '#122143',
  border: '1px solid #1f2d4d',
  borderRadius: 12,
  padding: 12,
  marginBottom: 10,
  color: '#fff',

  '.match-title': {
    fontSize: 13,
    color: '#d5def5',
    fontWeight: 500,
    marginBottom: 8,
  },

  '.winner-row': {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 12,

    '.odds': {
      color: '#77f7c2',
    },
  },

  '.stake-input': {
    backgroundColor: '#0e1a36',
    borderRadius: 8,
    padding: '6px 10px',
    border: '1px solid #1f2d4d',
    color: '#fff',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 8,

    input: {
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: '#fff',
      fontSize: 14,
      flex: 1,
    },

    '.btc-icon': {
      fontSize: 16,
      color: '#f7931a',
    },
  },

  '.payout-info': {
    fontSize: 12,
    color: '#8fa0c2',
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 6,

    '.value': {
      color: '#f7931a',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
    },
  },
}));

export const BetSummary = styled(Box)(() => ({
  padding: 12,
  background: '#101e3b',
  borderTop: '1px solid #1f2d4d',

  '.summary-row': {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 6,
    fontSize: 13,
    color: '#b2bcd1',

    '.value': {
      color: '#f7931a',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
    },
  },

  '.place-bet-btn': {
    marginTop: 10,
    background: '#5d5fef',
    color: '#fff',
    border: 'none',
    width: '100%',
    padding: '10px 0',
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.2s',

    '&:hover': {
      background: '#4c4edc',
    },
  },
}));
