import { Box, styled } from '@mui/material';

const PaginationWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-end',
  margin: `${theme.spacing(1)} auto`,

  '.MuiPagination-root': {
    '.MuiPagination-ul': {
      gap: theme.spacing(0.25),

      li: {
        '.MuiPaginationItem-root': {
          minWidth: theme.spacing(2),
          height: theme.spacing(2),
          backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25)`,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.secondary.main,
          fontSize: theme.spacing(0.875),
          fontFamily: '"Lexend", serif !important',
          fontWeight: 600,
          lineHeight: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing(0, 0.375),
          margin: theme.spacing(0),
          transition: '200ms all ease-in-out',

          '&:hover': {
            backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.4)`,
            color: theme.palette.secondary.main,
          },

          '&.Mui-selected': {
            backgroundColor: theme.palette.secondary.main,
            color: theme.palette.oxfordBlue.main,
          },

          '&.Mui-disabled': {
            opacity: 0.4,
          },
        },
      },
    },
  },
}));

export default PaginationWrapper;
