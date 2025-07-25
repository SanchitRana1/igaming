import { Box, styled } from '@mui/material';

const LinearProgressWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: theme.spacing(1.75),
  backgroundColor: theme.palette.oxfordBlue.main,
  borderRadius: theme.spacing(1.75),
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0.5),

  '.MuiLinearProgress-root': {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
    borderRadius: theme.spacing(0.5),
    filter: `drop-shadow(0 0 20px rgba(${theme.palette.secondary.mainOpacity}, 0.6))`,

    '.MuiLinearProgress-bar': {
      background: `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.light} 100%)`,
      borderRadius: 'inherit',
    },
  },
}));

export default LinearProgressWrapper;
