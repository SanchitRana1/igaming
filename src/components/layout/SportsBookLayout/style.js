import { Box, styled } from '@mui/material';

const PageLayoutWrapper = styled(Box)({
  minHeight: '100dvh',
  paddingTop: '51px', // theme.spacing(6.375)
  paddingLeft: '0px',
  paddingBottom: '32px', // theme.spacing(4)
  '& .main-content-holder': {
    minHeight: 'calc(100dvh - 51px)',
    display: 'flex',
    gap: '10px', // theme.spacing(1.25)
    padding: '0 14px', // theme.spacing(0, 1.75)
  },
  '& .home-banner-wrap': {
    padding: '0 14px',
    marginBottom: '10px', // theme.spacing(1.25)
    '& .home-banner-box': {
      position: 'relative',
      '& picture': {
        borderRadius: '4px', // theme.spacing(0.5)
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
        left: '16px', // theme.spacing(2)
        transform: 'translateY(-50%)',
        '& .MuiTypography-subtitle1': {
          color: '#ffffff', // hardcoded from theme.palette.typographyText.textMain
          fontSize: '16px', // theme.spacing(2)
          fontWeight: '700',
          lineHeight: 'normal',
          textShadow: '0px 1px 3px rgba(0,0,0,0.3)', // example replacement
          marginBottom: '2px', // theme.spacing(0.25)
        },
        '& .MuiTypography-subtitle2': {
          color: '#aaaaaa', // hardcoded from theme.palette.typographyText.textActive
          fontSize: '10px', // theme.spacing(1.25)
          fontWeight: '400',
          lineHeight: 'normal',
          textShadow: '0px 1px 3px rgba(0,0,0,0.3)', // example replacement
          marginBottom: '0px',
        },
      },
    },
  },
  '@media (max-width: 960px)': {
    // theme.breakpoints.down('ml')
    paddingTop: '55px', // theme.spacing(6.875)
    '& .main-content-holder': {
      flexDirection: 'column',
      gap: '12px', // theme.spacing(1.5)
      minHeight: 'calc(100dvh - 55px)',
    },
  },
  '@media (max-width: 600px)': {
    // theme.breakpoints.down('sm')
    '& .main-content-holder': {
      padding: '0 8px', // theme.spacing(0, 1)
    },
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .banner-text-box': {
          width: '58%',
          '& .MuiTypography-subtitle1': {
            fontSize: '12px', // theme.spacing(1.5)
            marginBottom: '4px', // theme.spacing(0.5)
          },
          '& .MuiTypography-subtitle2': {
            fontSize: '8px', // theme.spacing(1)
          },
        },
      },
    },
  },
});

const NavbarWrapper = styled(Box)({
  width: '100%',
  maxWidth: 'calc(100% - 130px)', // theme.spacing(16.25)
  margin: '0px',
  '@media (max-width: 960px)': {
    maxWidth: '100%',
  },
});

export { PageLayoutWrapper, NavbarWrapper };
