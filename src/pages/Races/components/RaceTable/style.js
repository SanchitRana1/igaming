import { Box, styled } from '@mui/material';

const RaceTableWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(3.75)}`,

  '.races-table-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.races-table-wrap': {
      '.table-wrapper': {
        '.MuiTableContainer-root': {
          '.MuiTable-root': {
            '.MuiTableCell-root': {
              '.ranking-icon-box': {
                width: theme.spacing(2),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                'img, svg': {
                  width: 'auto !important',
                  height: theme.spacing(2),
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2.5)}`,

    '.races-table-section': {
      '.races-table-wrap': {},
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

    '.races-table-section': {
      '.races-table-wrap': {},
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.races-table-section': {
      '.races-table-wrap': {},
    },
  },
}));

export default RaceTableWrapper;
