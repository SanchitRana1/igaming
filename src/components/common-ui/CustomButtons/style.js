import styled from '@emotion/styled';
import { Button } from '@mui/material';

// COMMON BUTTON START
const StyledButton = styled(Button)(({ theme }) => ({
  minWidth: 'unset',
  minHeight: theme.spacing(2.625),
  borderRadius: theme.spacing(0.25),
  fontFamily: 'Aeonik-Regular',
  fontSize: theme.spacing(1),
  fontWeight: '500',
  lineHeight: theme.spacing(1.2),
  textTransform: 'capitalize',
  padding: theme.spacing(0.625, 1),
  transition: '300ms all',
  '&:active': {
    transform: 'scale(0.95)',
  },
  '& .MuiTypography-root': {
    fontFamily: 'Aeonik-Regular',
    fontSize: theme.spacing(1),
    lineHeight: 'normal',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  '& svg': {
    width: theme.spacing(1),
    height: theme.spacing(1),
    transition: '300ms all',
  },
  // '&:hover': {
  //   backgroundColor: theme.palette.button.active,
  //   border: `1px solid ${ theme.palette.button.borderActive }`,
  //   color: theme.palette.button.contrastTextActive,
  //   '& svg': {
  //     fill: theme.palette.button.contrastTextActive,
  //   },
  // },
}));

// MAIN BUTTON START
const StyledMainButton = styled(StyledButton)(({ theme }) => ({
  backgroundColor: theme.palette.button.main,
  border: `1px solid ${ theme.palette.button.borderMain }`,
  color: theme.palette.button.contrastTextMain,
  '& svg': {
    fill: theme.palette.button.contrastTextMain,
  },
  '&:hover': {
    '& .MuiCircularProgress-root': {
      color: `${ theme.palette.button.main } !important`,
    },
    backgroundColor: theme.palette.button.main,
    border: `1px solid ${ theme.palette.button.borderMain }`,
    color: theme.palette.button.contrastTextMain,
    '& svg': {
      fill: theme.palette.button.contrastTextActive,
    },
  },
}));

// MAIN DARK BUTTON START
const StyledMainDarkButton = styled(StyledButton)(({ theme }) => ({
  backgroundColor: theme.palette.button.dark,
  border: `1px solid ${ theme.palette.button.borderDark }`,
  color: theme.palette.button.contrastTextMain,
  '& svg': {
    fill: theme.palette.button.contrastTextMain,
  },
  '&:hover': {
    '& .MuiCircularProgress-root': {
      color: `${ theme.palette.button.main } !important`,
    },
    backgroundColor: theme.palette.button.dark,
    border: `1px solid ${ theme.palette.button.borderDark }`,
    color: theme.palette.button.contrastTextMain,
  },
}));

// SKEW BUTTON START
const StyledSkewMainButton = styled(StyledButton)(({ theme }) => ({
  backgroundColor: theme.palette.button.main,
  border: `1px solid ${ theme.palette.button.borderMain }`,
  color: theme.palette.button.contrastTextMain,
  transform: 'skewX(-24deg)',
  '& svg': {
    fill: theme.palette.button.contrastTextMain,
  },
  '&:active': {
    transform: 'skewX(-24deg) scale(0.95)',
  },
  '& .MuiTypography-root': {
    transform: 'skewX(24deg)',
  },
  '&:hover': {
    backgroundColor: theme.palette.button.main,
    border: `1px solid ${ theme.palette.button.borderMain }`,
    color: theme.palette.button.contrastTextMain,
  },
}));

// SKEW DARK BUTTON START
const StyledSkewMainDarkButton = styled(StyledButton)(({ theme }) => ({
  backgroundColor: theme.palette.button.dark,
  border: `1px solid ${ theme.palette.button.borderDark }`,
  color: theme.palette.button.contrastTextMain,
  transform: 'skewX(-24deg)',
  '& svg': {
    fill: theme.palette.button.contrastTextMain,
  },
  '&:active': {
    transform: 'skewX(-24deg) scale(0.95)',
  },
  '& .MuiTypography-root': {
    transform: 'skewX(24deg)',
  },
  '&:hover': {
    backgroundColor: theme.palette.button.dark,
    border: `1px solid ${ theme.palette.button.borderDark }`,
    color: theme.palette.button.contrastTextMain,
  },
}));

// PRIMARY BUTTON START
const StyledPrimaryButton = styled(StyledButton)(({ theme }) => ({
  backgroundColor: theme.palette.button.primary,
  border: `1px solid ${ theme.palette.button.borderPrimary }`,
  color: theme.palette.button.contrastTextPrimary,
  '& svg': {
    fill: theme.palette.button.contrastTextPrimary,
  },
  '&:hover': {
    '& .MuiCircularProgress-root': {
      color: `${ theme.palette.button.main } !important`,
    },
    backgroundColor: theme.palette.button.primary,
    border: `1px solid ${ theme.palette.button.borderPrimary }`,
    color: theme.palette.button.contrastTextPrimary,
  },
}));

// SECONDARY BUTTON START
const StyledSecondaryButton = styled(StyledButton)(({ theme }) => ({
  backgroundColor: theme.palette.button.secondary,
  border: `1px solid ${ theme.palette.button.borderSecondary }`,
  color: theme.palette.button.contrastTextSecondary,
  '& svg': {
    fill: theme.palette.button.contrastTextSecondary,
  },
  '&:hover': {
    '& .MuiCircularProgress-root': {
      color: `${ theme.palette.button.main } !important`,
    },
    backgroundColor: theme.palette.button.secondary,
    border: `1px solid ${ theme.palette.button.borderSecondary }`,
    color: theme.palette.button.contrastTextSecondary,
  },
}));

export {
  StyledButton,
  StyledMainButton,
  StyledMainDarkButton,
  StyledSkewMainButton,
  StyledSkewMainDarkButton,
  StyledPrimaryButton,
  StyledSecondaryButton,
};
