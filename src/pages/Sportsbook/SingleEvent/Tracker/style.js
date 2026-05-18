import { styled, Box } from '@mui/material';

const TrackerWrapper = styled(Box)(({ theme }) => ({
  minHeight: '10dvh',
  maxHeight: '100dvh',
  backgroundColor: theme.palette.oxfordBlue.main,
  borderRadius: theme.spacing(0.5),
  overflow: 'hidden',
}));

export default TrackerWrapper;
