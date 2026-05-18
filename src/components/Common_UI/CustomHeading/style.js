import { Box, styled } from '@mui/material';

const HeadingWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  marginBottom: theme.spacing(1.25),

  '.heading-text': {
    color: theme.palette.white.main,
    fontSize: theme.spacing(1.75),
    fontWeight: 600,
    lineHeight: 1.4,
    textTransform: 'capitalize',
  },

  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(1),

    '.heading-text': {
      fontSize: theme.spacing(1.25),
    },
  },
}));

export default HeadingWrapper;
