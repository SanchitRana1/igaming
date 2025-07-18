// BetDetailModalWrapper.js
import { Box, styled } from '@mui/material';

const BetDetailModalWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.tertiary.main,
  borderRadius: theme.spacing(1),
  padding: theme.spacing(2),
  width: '100%',
  maxWidth: 640,
  margin: '0 auto',

  '.modal-title': {
    fontSize: theme.spacing(1.5),
    fontWeight: 700,
    color: theme.palette.white.main,
    marginBottom: theme.spacing(2),
  },

  '.bet-card': {
    backgroundColor: theme.palette.secondary.dark,
    borderRadius: theme.spacing(1),
    padding: theme.spacing(1.5),
    marginBottom: theme.spacing(2),
    color: theme.palette.white.main,
  },

  '.bet-label': {
    fontSize: theme.spacing(1),
    fontWeight: 600,
    color: theme.palette.grey[400],
    marginRight: theme.spacing(1),
  },

  '.bet-value': {
    fontSize: theme.spacing(1),
    fontWeight: 400,
    color: theme.palette.white.main,
  },
}));

export default BetDetailModalWrapper;
