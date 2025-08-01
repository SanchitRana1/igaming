import { Box, styled } from '@mui/material';

const SectionHeadingWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  gap: theme.spacing(0.75),
  marginBottom: theme.spacing(1.5),
  transition: '200ms all ease-in-out',

  '.icon-box': {
    width: theme.spacing(1.5),
    minWidth: theme.spacing(1.5),
    height: theme.spacing(1.5),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    svg: {
      width: 'inherit',
      height: 'inherit',
      fill: theme.palette.vistaBlue.main,
      transition: '200ms all ease-in-out',
    },

    img: {
      width: 'inherit',
      height: 'inherit',
      objectFit: 'contain',
      objectPosition: 'center',
      filter:
        'brightness(0) saturate(100%) invert(70%) sepia(7%) saturate(4004%) hue-rotate(188deg) brightness(94%) contrast(85%);',
      transition: '200ms all ease-in-out',
    },
  },

  '.text': {
    color: theme.palette.white.main,
    fontSize: theme.spacing(1.25),
    fontWeight: 600,
    lineHeight: 1.45,
    transition: '200ms all ease-in-out',
  },

  [theme.breakpoints.down('lg')]: {
    marginBottom: theme.spacing(1.25),

    '.icon-box': {
      width: theme.spacing(1.125),
      minWidth: theme.spacing(1.125),
      height: theme.spacing(1.125),
    },

    '.text': {
      fontSize: theme.spacing(1.125),
    },
  },

  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(1),

    '.icon-box': {
      width: theme.spacing(1),
      minWidth: theme.spacing(1),
      height: theme.spacing(1),
    },

    '.text': {
      fontSize: theme.spacing(1),
    },
  },
}));

export default SectionHeadingWrapper;
