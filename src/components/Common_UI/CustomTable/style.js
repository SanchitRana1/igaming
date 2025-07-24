import { Box, styled } from '@mui/material';

const TableWrapper = styled(Box)(({ theme }) => ({
  '&.table-wrapper': {
    margin: `${theme.spacing(0)} auto`,

    '.MuiTableContainer-root': {
      '--table-border-radius': theme.spacing(0.25),
      backgroundColor: theme.palette.oxfordBlue.main,
      backgroundImage: 'none !important',
      borderRadius: `calc(var(--table-border-radius) + ${theme.spacing(0.125)})`,
      padding: theme.spacing(0.125, 0.25),

      '.MuiTable-root': {
        backgroundColor: 'transparent',
        borderSpacing: theme.spacing(0, 0.125),

        '.MuiTableRow-root': {
          '.MuiTableCell-root': {
            backgroundColor: `rgba(${theme.palette.cetaceanBlue.mainOpacity}, 0.85)`,
          },

          '&:nth-child(even)': {
            '.MuiTableCell-root': {
              backgroundColor: `rgba(${theme.palette.cetaceanBlue.mainOpacity}, 0.65)`,
            },
          },
        },

        '.MuiTableCell-root': {
          '--text-color': theme.palette.white.main,
          '--icon-img-width': theme.spacing(1.25),
          borderBottom: 0,
          color: 'var(--text-color)',
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overFlow: 'hidden',
          padding: theme.spacing(1),

          '&.MuiTableCell-head': {
            backgroundColor: theme.palette.oxfordBlue.main,
            fontWeight: 500,
          },

          svg: {
            width: 'var(--icon-img-width)',
            height: 'var(--icon-img-width)',
            fill: 'var(--text-color)',
          },

          img: {
            width: 'var(--icon-img-width)',
            height: 'var(--icon-img-width)',
            objectFit: 'cover',
            objectPosition: 'center',
          },

          '&:first-child': {
            borderRadius: 'var(--table-border-radius) 0 0 var(--table-border-radius)',
          },

          '&:last-child': {
            borderRadius: '0 var(--table-border-radius) var(--table-border-radius) 0',
          },

          '&.no-data-cell': {
            padding: theme.spacing(0),
          },
        },

        '&.rox-clickable': {
          '.MuiTableRow-root:hover:not(.MuiTableRow-head)': {
            '.MuiTableCell-root': {
              backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.15)`,
              cursor: 'pointer',
            },
          },
        },
      },
    },
  },
}));

export default TableWrapper;
