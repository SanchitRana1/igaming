import { Box, styled } from '@mui/material';

const BrandLogoLoaderWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '100dvh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(0),
  margin: theme.spacing(0),

  '&.inside-content-loader': {
    height: `calc(100dvh - ${theme.layoutComponent.headerHeight} - ${theme.spacing(2.5)})`,
  },

  '.brand-logo-loader': {
    width: `clamp(${theme.spacing(5)}, 6vw, ${theme.spacing(6)})`,
    maxWidth: '100%',
    height: 'auto',
  },

  [theme.breakpoints.down('lg')]: {
    '&.inside-content-loader': {
      height: `calc(100dvh - ${theme.layoutComponent.headerHeightSmall} - ${theme.spacing(2.5)})`,
    },
  },

  [theme.breakpoints.down('md')]: {
    '&.inside-content-loader': {
      height: `calc(100dvh - ${theme.layoutComponent.headerHeightSmall} - ${theme.layoutComponent.mobileNavbarHeight} - ${theme.spacing(2.5)})`,
    },
  },
}));

export default BrandLogoLoaderWrapper;
