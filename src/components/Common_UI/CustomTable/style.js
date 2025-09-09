import { Box, styled } from '@mui/material';

const TableWrapper = styled(Box)(({ theme }) => ({
  '&.table-wrapper': {
    margin: `${theme.spacing(0)} auto`,

    '.MuiTableContainer-root': {
      '--table-border-radius': theme.spacing(0.375),
      backgroundColor: 'transparent',
      backgroundImage: 'none !important',
      borderRadius: `calc(var(--table-border-radius) + ${theme.spacing(0.125)})`,

      '.MuiTable-root': {
        backgroundColor: 'transparent',
        // borderSpacing: theme.spacing(0, 0.125),

        '.MuiTableRow-root': {
          '&:nth-child(2n)': {
            animation: '0.25s ease-out 0s 1 normal none running smooth-slide1',

            '@keyframes smooth-slide1': {
              '0%': {
                transform: 'translateY(-100%)',
              },
            },
          },

          '&:nth-child(2n + 1)': {
            animation: '0.25s ease-out 0s 1 normal none running smooth-slide2',

            '@keyframes smooth-slide2': {
              '0%': {
                transform: 'translate(0, -100%)',
              },
            },
          },

          '&:nth-child(odd)': {
            '.MuiTableCell-root': {
              backgroundColor: theme.palette.oxfordBlue.main,
            },
          },

          '&:nth-child(even)': {
            '.MuiTableCell-root': {
              backgroundColor: theme.palette.cetaceanBlue.main,
            },
          },
        },

        '.MuiTableCell-root': {
          '--text-color': theme.palette.white.main,
          '--icon-img-width': theme.spacing(1.125),
          borderBottom: 0,
          color: 'var(--text-color)',
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          padding: theme.spacing(1),

          '&.MuiTableCell-head': {
            backgroundColor: 'transparent !important',
            fontWeight: 500,
            padding: theme.spacing(0.75, 1),

            '.MuiTypography-root': {
              fontWeight: 500,
            },
          },

          '.MuiTypography-root': {
            color: 'var(--text-color)',
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
          },

          '.img-box': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          },

          svg: {
            width: 'var(--icon-img-width)',
            height: 'var(--icon-img-width)',
            fill: 'var(--text-color)',
          },

          img: {
            width: 'var(--icon-img-width)',
            height: 'var(--icon-img-width)',
            objectFit: 'contain',
            objectPosition: 'center',
          },

          '&:first-child': {
            borderRadius: 'var(--table-border-radius) 0 0 var(--table-border-radius)',
          },

          '&:last-child': {
            borderRadius: '0 var(--table-border-radius) var(--table-border-radius) 0',
          },

          '&.no-data-cell': {
            borderRadius: 'var(--table-border-radius)',
            padding: theme.spacing(0),
          },
        },

        '&.rox-clickable': {
          '.MuiTableRow-root:hover:not(.MuiTableRow-head)': {
            '.MuiTableCell-root': {
              backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.35)`,
              cursor: 'pointer',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '&.table-wrapper': {
      '.MuiTableContainer-root': {
        '.MuiTable-root': {
          '.MuiTableCell-root': {
            padding: theme.spacing(0.625),

            '&.MuiTableCell-head': {
              padding: theme.spacing(0.5, 0.625),
            },
          },
        },
      },
    },
  },
}));

export default TableWrapper;
