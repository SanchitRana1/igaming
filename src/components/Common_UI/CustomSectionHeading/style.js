import { Box, styled } from '@mui/material';

const SectionHeadingWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  gap: theme.spacing(0.75),
  marginBottom: theme.spacing(1.75),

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
    },
  },

  '.text': {
    color: theme.palette.white.main,
    fontSize: theme.spacing(1.25),
    fontWeight: 600,
    lineHeight: 1.45,
  },

  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(1.25),
  }
}));

export default SectionHeadingWrapper;
