import { Box, styled } from '@mui/material';

const SearchWrapper = styled(Box)(({ theme }) => ({
  '& .match-wrapper': {
    padding: '10px 0 10px 0',
    '& .MuiCircularProgress-svg': {
      color: theme.palette.button.main,
    },
    '& .load-more-btn': {
      width: '100%',
      backgroundColor: theme.palette.button.button_01,
      border: `1px solid ${ theme.palette.border.transparent }`,
      borderRadius: theme.spacing(0.5),
      color: theme.palette.button.contrastTextMain,
      fontSize: theme.spacing(0.625),
      fontWeight: '700',
      lineHeight: 'normal',
      letterSpacing: theme.spacing(0.063),
      textTransform: 'uppercase',
      padding: theme.spacing(1.125),
      margin: theme.spacing(0),
      transition: '300ms all',
      '&:hover': {
        backgroundColor: theme.palette.button.main,
        border: `1px solid ${ theme.palette.button.borderMain }`,
      },
      '&:active': {
        transform: 'scale(0.95)',
      },
      '& .MuiCircularProgress-root': {
        width: '30px !important',
        height: '30px !important',
      },
    },
    '& .not-found': {
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      margin: theme.spacing(3, 0, 3, 0),
    },
  },
}));

export default SearchWrapper;
