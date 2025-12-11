import { Drawer, styled } from '@mui/material';

const DrawerWrapper = styled(Drawer)(({ theme }) => ({
  '&.custom-drawer-wrapper': {
    width: '100%',

    '.MuiDrawer-paper': {
      width: '100%',
      backgroundColor: theme.palette.cetaceanBlue.main,
      backgroundImage: 'none',
      overflow: 'hidden',

      '.close-btn': {
        width: `${theme.spacing(1.5)} !important`,
        minWidth: `${theme.spacing(1.5)} !important`,
        height: `${theme.spacing(1.5)} !important`,
        padding: `${theme.spacing(0.375)} !important`,
        position: 'absolute !important',
        top: theme.spacing(0.375),
        right: theme.spacing(0.375),
        transition: '200ms all ease-in-out !important',
        pointeEvents: 'auto !important',
        zIndex: '2000 !important',

        svg: {
          width: `${theme.spacing(0.625)} !important`,
          height: `${theme.spacing(0.625)} !important`,
        },

        '@media (hover: hover) and (pointer: fine)': {
          '&:hover': {
            transform: 'rotate(90deg) !important',
          },
        },
      },

      '.drawer-header': {
        '--title-text-color': theme.palette.white.main,
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        color: 'var(--title-text-color)',
        fontSize: theme.spacing(1.25),
        fontWeight: 700,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        padding: theme.spacing(1, 1.25),

        '.drawer-title-text': {
          color: 'inherit',
          fontSize: 'inherit',
          fontWeight: 'inherit',
          lineHeight: 'inherit',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.75),

          'svg, img': {
            width: theme.spacing(1.375),
            height: theme.spacing(1.375),
          },

          svg: {
            fill: 'var(--title-text-color)',
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
            filter:
              'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(307deg) brightness(104%) contrast(103%)',
          },
        },

        '.brand-logo-box': {
          width: '100%',
          maxWidth: theme.spacing(5),

          img: {
            width: '100%',
            maxWidth: '100%',
            height: 'auto',
          },
        },
      },

      '.drawer-body': {
        width: '100%',
        overflowY: 'auto',
        padding: theme.spacing(1),
      },
    },

    '&.setup-guide-drawer': {
      '.MuiDrawer-paper': {
        // maxHeight: '70%',
      },
    },
  },

  [theme.breakpoints.down('md')]: {},
}));

export default DrawerWrapper;
