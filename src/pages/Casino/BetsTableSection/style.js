import { Box, styled } from '@mui/material';

const BetsTableWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.containerWidth,
  margin: `${theme.spacing(0)} auto`,

  '.bets-table-section': {
    '.bets-table-wrap': {
      '.bets-table-box': {
        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },
      },
    },
  },
}));

export default BetsTableWrapper;
