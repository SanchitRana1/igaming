import { Box, IconButton, styled } from '@mui/material';

const StyledSliderButton = styled(IconButton)(({ theme }) => ({
  '&.embla__button': {
    backgroundColor: theme.palette.button.borderDark,
    cursor: 'pointer',
    padding: theme.spacing(0.5),
    transition: '300ms all',
    '& svg': {
      width: theme.spacing(0.875),
      height: theme.spacing(0.875),
      fill: theme.palette.button.contrastTextActive,
      transition: '300ms all',
    },
    '&.embla__button--prev:active': {
      transform: `translateX(${ theme.spacing(-0.5) })`,
    },
    '&.embla__button--next:active': {
      transform: `translateX(${ theme.spacing(0.5) })`,
    },
    '&:hover': {
      backgroundColor: theme.palette.button.main,
      '& svg': {
        fill: theme.palette.button.contrastTextMain,
      },
    },
    '&.Mui-disabled': {
      pointerEvents: 'all',
      cursor: 'no-drop',
      '&:hover': {
        backgroundColor: theme.palette.button.borderDark,
        '& svg': {
          fill: theme.palette.button.contrastTextActive,
        },
      },
      '&:active': {
        transform: `translateX(${ theme.spacing(0) })`,
      },
    },
  },
}));

const SliderButtonWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: theme.spacing(0.5),
}));

export { SliderButtonWrapper, StyledSliderButton };
