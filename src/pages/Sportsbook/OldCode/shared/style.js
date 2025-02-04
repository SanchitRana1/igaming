import { IconButton, styled } from '@mui/material';

const FavMatchBtnWrapper = styled(IconButton)(({ theme, active }) => ({
  ...(active ? { '& svg': { fill: `${ theme.palette.button.main } !important` } } : {}),
}));

export default FavMatchBtnWrapper;
