import { Box, styled } from '@mui/material';

const SetupGuideDrawerWrapper = styled(Box)(({ theme }) => ({
  ol: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    paddingLeft: theme.spacing(1.25),

    li: {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1),
      fontWeight: 400,
      lineHeight: 1.4,

      '.sub-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 400,
        lineHeight: 1.4,
        display: 'block',
        marginTop: theme.spacing(0.25),
      },
    },
  },

  '.video-guide-box': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.875),
    aspectRatio: '16/9',
    marginTop: theme.spacing(1.75),
    img: {
      width: '100%',
      height: '100%',
      objectFit: 'cover', // or 'contain' if you don’t want cropping
      display: 'block',
    },
  },
}));

const OpenDrawerWrapper = styled(Box)(({ theme }) => ({
  '&.open-drawer-wrapper': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    zIndex: 51,
    padding: theme.spacing(1, 0.5),
    margin: theme.spacing(0),
    position: 'fixed',
    left: theme.spacing(0),
    bottom: theme.layoutComponent.mobileNavbarHeight,

    '.close-btn': {
      width: `${theme.spacing(1.75)} !important`,
      minWidth: `${theme.spacing(1.75)} !important`,
      height: `${theme.spacing(1.75)} !important`,
      minHeight: `${theme.spacing(1.75)} !important`,
      padding: `${theme.spacing(0.5)} !important`,
    },

    '.text-wrap': {
      width: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      '.icon-box': {
        width: theme.spacing(2),
        minWidth: theme.spacing(2),
        height: theme.spacing(2),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        'svg, img': {
          width: '100%',
          height: '100%',
        },

        svg: {
          fill: theme.palette.secondary.main,
        },

        img: {
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },

      '.text-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.125),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 600,
          lineHeight: 1.4,
        },

        '.subtitle-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.625),
          fontWeight: 600,
          lineHeight: 1.4,
        },
      },
    },
  },
}));

export { SetupGuideDrawerWrapper, OpenDrawerWrapper };
