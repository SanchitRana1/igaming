import { Box, styled } from '@mui/material';

const MtsToastWrapper = styled(Box)(({ theme }) => ({
  '& .MuiButtonBase-root': {
    display: 'flex',
    justifyContent: 'left',
    padding: theme.spacing(0),
    margin: theme.spacing(0),
  },
  '& svg': {
    width: theme.spacing(1.25),
    height: theme.spacing(1.25),
    fill: theme.palette.lightShade.main,
  },
}));

export default MtsToastWrapper;
