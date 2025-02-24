import { Box, styled } from '@mui/material';

const SportsbookOddsWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto`,

  '.sportsbook-odds-section': {
    '.sportsbook-odds-wrap': {
      '.sportsbook-odds-box': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.MuiAccordion-root.accordion': {
          width: '100%',
        },
      },
    },
  },
}));

export default SportsbookOddsWrapper;
