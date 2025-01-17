import { Box, styled } from '@mui/material';

const PageLayoutWrapper = styled(Box)(({ theme }) => ({
  minHeight: '100dvh',
  paddingTop: theme.spacing(6.375),
  paddingLeft: theme.spacing(0),
  paddingBottom: theme.spacing(4),
  '& .main-content-holder': {
    minHeight: `calc(100dvh - ${ theme.spacing(6.375) })`,
    display: 'flex',
    gap: theme.spacing(1.25),
    padding: theme.spacing(0, 1.75),
  },
  '& .home-banner-wrap': {
    padding: theme.spacing(0, 1.75),
    marginBottom: theme.spacing(1.25),
    '& .home-banner-box': {
      position: 'relative',
      '& picture': {
        borderRadius: theme.spacing(0.5),
        lineHeight: '0',
        display: 'block',
        overflow: 'hidden',
      },
      '& img': {
        width: '100%',
        maxWidth: '100%',
        height: 'auto',
      },
      '& .banner-text-box': {
        position: 'absolute',
        top: '50%',
        left: theme.spacing(2),
        transform: 'translateY(-50%)',
        '& .MuiTypography-subtitle1': {
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(2),
          fontWeight: '700',
          lineHeight: 'normal',
          textShadow: theme.textShadows[ 1 ],
          marginBottom: theme.spacing(0.25),
        },
        '& .MuiTypography-subtitle2': {
          color: theme.palette.typographyText.textActive,
          fontSize: theme.spacing(1.25),
          fontWeight: '400',
          lineHeight: 'normal',
          textShadow: theme.textShadows[ 1 ],
          marginBottom: theme.spacing(0),
        },
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    paddingTop: theme.spacing(6.875),
    '& .main-content-holder': {
      flexDirection: 'column',
      gap: theme.spacing(1.5),
      minHeight: `calc(100dvh - ${ theme.spacing(6.875) })`,
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .main-content-holder': {
      padding: theme.spacing(0, 1),
    },
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .banner-text-box': {
          width: '58%',
          '& .MuiTypography-subtitle1': {
            fontSize: theme.spacing(1.5),
            marginBottom: theme.spacing(0.5),
          },
          '& .MuiTypography-subtitle2': {
            fontSize: theme.spacing(1),
          },
        },
      },
    },
  },
}));

const NavbarWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: `calc(100% - ${ theme.spacing(16.25) })`,
  margin: theme.spacing(0),
  [ theme.breakpoints.down('ml') ]: {
    maxWidth: '100%',
  },
}));

export { PageLayoutWrapper, NavbarWrapper };
