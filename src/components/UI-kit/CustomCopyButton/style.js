import { IconButton, styled } from '@mui/material';

const CopyButtonWrapper = styled(IconButton)(({ theme }) => ({
  width: theme.spacing(1.5),
  minWidth: theme.spacing(1.5),
  height: theme.spacing(1.5),
  padding: theme.spacing(0.25),

  svg: {
    width: theme.spacing(0.875),
    height: theme.spacing(0.875),
    fill: theme.palette.white.main,
  },

  '&.copied': {
    svg: {
      fill: theme.palette.success.main,
    },
  },
}));

export default CopyButtonWrapper;
