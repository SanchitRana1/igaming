import { styled, Box } from '@mui/material';

const TrackerWrapper = styled(Box)(({ theme }) => ({
  '.tracker-accordion': {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    borderRadius: 8,
    marginBottom: theme.spacing(2),

    '.MuiAccordionSummary-root': {
      minHeight: 48,
      padding: theme.spacing(1, 2),
    },

    '.MuiAccordionDetails-root': {
      padding: theme.spacing(2),
    },
  },

  '.sports-wizard-wrap': {
    width: '100%',
    backgroundColor: '#121212',
    borderRadius: 8,
    padding: theme.spacing(2),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  '.statistics-content': {
    width: '100%',

    '.statistics__wrap': {
      width: '100%',
      minHeight: 200,
      backgroundColor: '#222',
      borderRadius: 4,
    },
  },
}));

export default TrackerWrapper;
