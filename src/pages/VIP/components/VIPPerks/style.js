import { Box, styled } from '@mui/material';

const VIPPerksWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-perks-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.vip-perks-wrap': {
      '.table-wrapper': {
        '.MuiTableContainer-root': {
          '.MuiTable-root': {
            '.MuiTableRow-root': {
              '.MuiTableCell-root': {
                svg: {
                  fill: theme.palette.success.light,
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.vip-perks-section': {
      '.vip-perks-wrap': {},
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.vip-perks-section': {
      '.vip-perks-wrap': {},
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-perks-section': {
      '.vip-perks-wrap': {},
    },
  },
}));

export default VIPPerksWrapper;
