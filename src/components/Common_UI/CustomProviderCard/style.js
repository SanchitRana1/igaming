import { Box, styled } from '@mui/material';

const ProviderCardWrapper = styled(Box)(({ theme }) => ({
  '&.provider-card': {
    // background: `linear-gradient(160deg, rgba(${theme.palette.caribbeanGreen.mainOpacity}, 0.5), transparent)`,
    borderRadius: theme.spacing(0.625),
    overflow: 'hidden',
    cursor: 'pointer',
    padding: theme.spacing(0.125),
    margin: theme.spacing(0),
    marginTop: theme.spacing(0.4),
    position: 'relative',
    transition: '200ms all ease-in-out',

    // change here
    '.provider-img-box': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(0.5),
      aspectRatio: '162/80',
      lineHeight: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      img: {
        width: '100%',
        maxWidth: '80%',
        height: '100%',
        maxHeight: '80%',
        objectFit: 'contain',
        objectPosition: 'center',
        filter:
          'brightness(0) saturate(100%) invert(100%) sepia(3%) saturate(7479%) hue-rotate(317deg) brightness(112%) contrast(90%)',
        transition: '200ms all ease-in-out',
      },
    },

    '&:hover': {
      '.provider-img-box': {
        img: {
          transform: 'scale(1.15)',
          // filter:
          //   'brightness(0) saturate(100%) invert(87%) sepia(87%) saturate(3911%) hue-rotate(81deg) brightness(89%) contrast(85%)',
        },
      },
    },
  },
  [theme.breakpoints.down('md')]: {
    '&.provider-card': {
      width: theme.spacing(7.8),
      '.provider-img-box': {
        height: theme.spacing(4.8),
      },
    },
  },
}));

export default ProviderCardWrapper;
