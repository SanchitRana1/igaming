import { Box, styled } from '@mui/material';

const ScoreCardWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  minHeight: theme.spacing(12.5),
  backgroundColor: theme.palette.oxfordBlue.main,
  borderRadius: theme.spacing(0.5),
  margin: `${theme.spacing(0)} auto`,
  display: 'none',
}));

export default ScoreCardWrapper;
