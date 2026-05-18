import { Box, styled } from '@mui/material';

const SliderWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(0, 0.5),

  '.MuiSlider-root': {
    height: theme.spacing(0.5),
    borderRadius: '999px',
    padding: theme.spacing(0.75, 0),
    marginBottom: theme.spacing(1.25),

    '.MuiSlider-thumb': {
      backgroundColor: theme.palette.secondary.main,
      border: `4px solid ${theme.palette.primary.main}`,

      '.MuiSlider-valueLabel': {
        backgroundColor: theme.palette.tertiary.main,
      },
    },

    '.MuiSlider-rail, .MuiSlider-track': {
      width: `calc(100% + ${theme.spacing(1)})`,
      marginLeft: `${theme.spacing(-0.5)}`,
    },

    '.MuiSlider-rail': {
      backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.75)`,
    },

    '.MuiSlider-track': {
      backgroundColor: theme.palette.primary.main,
    },

    '.MuiSlider-markLabel': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
    },

    '.MuiSlider-mark': {
      backgroundColor: theme.palette.secondary.main,
    },
  },
}));

export default SliderWrapper;
