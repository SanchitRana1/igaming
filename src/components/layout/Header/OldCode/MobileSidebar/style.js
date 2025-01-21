import { Box, styled } from '@mui/material';

const MobileSidebarWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: theme.spacing(1),
  '& .mobile-toggle-btn': {
    padding: theme.spacing(0.5),
    transition: '300ms all',
    '& svg': {
      width: theme.spacing(1.25),
      height: theme.spacing(1.25),
      fill: theme.palette.button.contrastTextMain,
      transition: '300ms all',
    },
    '&:hover': {
      '& svg': {
        fill: theme.palette.button.contrastTextActive,
      },
    },
    '&:active': {
      transform: 'scale(0.95)',
    },
  },
}));

export default MobileSidebarWrapper;
