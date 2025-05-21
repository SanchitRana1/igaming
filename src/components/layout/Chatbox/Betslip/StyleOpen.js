import { Box, Button, Card, Typography, styled } from '@mui/material';

export const OpenBetsWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.oxfordBlue.main,
  minHeight: '100vh',
  overflowY: 'auto',
  color: theme.palette.white.main,
}));

export const BetCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2.5),
  boxShadow: `0 2px 8px ${theme.palette.policeBlue.main}`,
  borderRadius: theme.spacing(1),
  overflow: 'hidden',
  backgroundColor: theme.palette.oxfordBlue.main,
  color: theme.palette.white.main,
  border: `1px solid ${theme.palette.policeBlue.main}`,
  '&:hover': {
    boxShadow: `0 4px 16px ${theme.palette.policeBlue.main}`,
  },
}));

export const BetHeader = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '15px',
}));

export const BetInfo = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
}));

export const BetStatus = styled(Typography)(({ theme }) => ({
  color: theme.palette.vistaBlue.main,
  fontWeight: 'bold',
  fontSize: '16px',
}));

export const BetDetailsContainer = styled(Box)(() => ({
  marginTop: '15px',
}));

export const BetTeams = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  marginBottom: theme.spacing(1.25),
  color: theme.palette.white.main,
}));

export const BetOdds = styled(Box)(({ theme }) => ({
  fontSize: '14px',
  fontWeight: 'bold',
  color: theme.palette.vistaBlue.main,
  marginBottom: theme.spacing(2),
}));

export const BetWager = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(1.25),
  fontSize: '14px',
  color: theme.palette.text.secondary,
}));

export const CopyButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.common.white,
  '&:hover': {
    backgroundColor: theme.palette.secondary.dark,
  },
}));

export const LoadMoreContainer = styled(Box)(() => ({
  textAlign: 'center',
  marginTop: '20px',
}));

export const LoadMoreText = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 'bold',
  fontSize: '16px',
}));

export const BetIdWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5), // ~4px gap
  fontSize: theme.spacing(1.25), // ~10px
  fontWeight: 500,
  color: theme.palette.vistaBlue.main,
  cursor: 'pointer',

  '.copy-icon': {
    width: '10px',
    height: '10px',
    display: 'inline-block',
  },
}));
