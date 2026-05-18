import { Box, styled } from '@mui/material';

const DataNotFoundWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  backgroundColor: theme.palette.oxfordBlue.main,
  border: `1px solid ${theme.palette.indigoRainbow.main}`,
  borderRadius: theme.spacing(0.75),
  padding: theme.spacing(1),
  margin: `${theme.spacing(0)} auto`,

  '.lottie-box': {
    width: '100%',
    maxWidth: theme.spacing(14),
    aspectRatio: 2 / 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: `${theme.spacing(0)} auto`,

    svg: {
      animation: 'hueRotate 5s linear infinite',

      '@keyframes hueRotate': {
        from: {
          filter: 'hue-rotate(0deg)',
        },

        to: {
          filter: 'hue-rotate(360deg)',
        },
      },
    },
  },

  '.MuiTypography-h6': {
    color: theme.palette.white.main,
    fontSize: theme.spacing(1.5),
    fontWeight: 500,
    lineHeight: 1.5,
    textAlign: 'center',
    marginBottom: theme.spacing(1),
  },
}));

export default DataNotFoundWrapper;
