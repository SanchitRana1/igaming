import { Box, styled } from '@mui/material';

const ProviderCardWrapper = styled(Box)(({ theme }) => ({
  '&.provider-card': {
    // background: `linear-gradient(160deg, rgba(${theme.palette.caribbeanGreen.mainOpacity}, 0.5), transparent)`,
    borderRadius: theme.spacing(0.625),
    overflow: 'hidden',
    cursor: 'pointer',
    padding: theme.spacing(0.125),
    margin: theme.spacing(0),
    position: 'relative',
    transition: '200ms all ease-in-out',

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
        transition: '200ms all ease-in-out',
      },
    },

    '&:hover': {
      transform: `translateY(${theme.spacing(-0.75)})`,
    },
  },
}));

export default ProviderCardWrapper;
