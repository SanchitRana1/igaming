import { Box, styled } from '@mui/material';

const TableWrapper = styled(Box)(({ theme }) => ({
  '&.table-wrapper': {
    margin: `${theme.spacing(0)} auto`,

    '.MuiTableContainer-root': {
      '--table-border-radius': theme.spacing(0.25),
      maxHeight: '80dvh',
      backgroundColor: theme.palette.cetaceanBlue.main,
      backgroundImage: 'none !important',
      borderRadius: 'var(--table-border-radius)',
      overflow: 'hidden',

      '.MuiTable-root': {
        '.MuiTableRow-root': {
          '.MuiTableCell-root': {
            backgroundColor: theme.palette.oxfordBlue.main,
          },

          '&:nth-child(even)': {
            '.MuiTableCell-root': {
              backgroundColor: theme.palette.cetaceanBlue.main,
            },
          },
        },

        '.MuiTableCell-root': {
          '--text-color': theme.palette.white.main,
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
            backgroundColor: theme.palette.cetaceanBlue.main,
            fontWeight: 400,
            padding: theme.spacing(0.75, 1),
          },

          '.MuiStack-root': {
            '--icon-img-width': theme.spacing(1.25),
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'row',
            gap: theme.spacing(0.5),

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
          },

          '&:first-child': {
            borderRadius: 'var(--table-border-radius) 0 0 var(--table-border-radius)',
          },

          '&:last-child': {
            borderRadius: '0 var(--table-border-radius) var(--table-border-radius) 0',
          },
        },
      },
    },
  },
}));

export default TableWrapper;
