import { Box, styled } from '@mui/material';

const MobileBottomNavbarWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  height: theme.layoutComponent.mobileNavbarHeight,
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `0 -1px ${theme.palette.policeBlue.main}`,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 53,
  position: 'fixed',
  left: theme.spacing(0),
  bottom: theme.spacing(0),
  transition: '200ms all ease-in-out',

  '.mobile-bottom-navbar-section': {
    width: '100%',
    padding: theme.spacing(0, 1),

    '.mobile-bottom-navbar-wrap': {
      width: '100%',
      maxWidth: theme.spacing(26),
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      margin: `${theme.spacing(0)} auto`,

      '.mobile-nav-link': {
        '--nav-link-color': theme.palette.white.main,
        width: '100%',
        maxWidth: 'calc(100% / 5)',
        textDecoration: 'none',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.25),
        cursor: 'pointer',
        padding: theme.spacing(0.75, 0.25),
        position: 'relative',
        transition: '200ms all ease-in-out',

        '&::before': {
          content: "''",
          width: '65%',
          background: `linear-gradient(${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
          borderRadius: theme.spacing(1),
          aspectRatio: '1/1',
          zIndex: '-1',
          opacity: '0',
          pointerEvents: 'none',
          filter: 'blur(10px)',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          transition: '200ms all ease-in-out',
        },

        '.icon-box': {
          width: theme.spacing(1.125),
          height: theme.spacing(1.125),

          svg: {
            width: 'inherit',
            height: 'inherit',
            fill: 'var(--nav-link-color)',
            transition: '200ms all ease-in-out',
          },
        },

        '.text': {
          width: '100%',
          color: 'var(--nav-link-color)',
          fontSize: theme.spacing(0.75),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'center',
          display: 'block',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          transition: '200ms all ease-in-out',
        },

        '&.active': {
          '&::before': {
            opacity: '0.75',
          },
        },

        '&.highlighted-link': {
          '--nav-link-color': theme.palette.secondary.main,

          '&.active': {
            '--nav-link-color': theme.palette.white.main,
          },
        },
      },
    },
  },
}));

export default MobileBottomNavbarWrapper;
