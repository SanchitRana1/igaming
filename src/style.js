import { Box, styled } from '@mui/material';

const MainLayoutWrapper = styled(Box)(({ theme }) => ({
  minHeight: '100dvh !important',
  backgroundColor: `${ theme.palette.solidColor.layoutBg } !important`,
  background: 'url("/assets/images/stock-images/layout-bg.png") !important',
  backgroundRepeat: 'no-repeat !important',
  backgroundSize: '100% 100% !important',
  backgroundPosition: 'center top !important',
  backgroundAttachment: 'fixed !important',
  userSelect: 'text',
  '& .btn-grp': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    '& .MuiButtonBase-root': {
      padding: theme.spacing(0.625, 1.5),
      '&:last-child': {
        padding: theme.spacing(0.875, 1.5),
        marginLeft: theme.spacing(-0.25),
      },
    },
  },
}));

export default MainLayoutWrapper;
