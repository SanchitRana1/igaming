import { styled } from '@mui/material/styles';

const LoaderContainer = styled('div')(({ theme }) => ({
  height: '100dvh',
  width: '100%',
  left: 0,
  top: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

  '& .loader-img': {
    maxHeight: 45,
    maxWidth: 'auto',
  },

  '& .full-body-loader-SB': {
    flexDirection: 'column',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',

    '& img': {
      zIndex: 9,
      width: '6%',
      textShadow: theme.customShadows?.textShadow || 'none',
      filter: theme.customShadows?.dropShadow || 'none',
      color: theme.palette.text.primary,
    },

    '& span': {
      fontSize: 25,
      fontWeight: 'bold',
      color: theme.palette.text.primary,
      textShadow: theme.customShadows?.textShadow || 'none',
      position: 'absolute',
      bottom: -25,
    },
  },
}));

export default LoaderContainer;
