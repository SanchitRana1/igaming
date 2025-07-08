import { Button, styled } from '@mui/material';

const PromotionCategoryButtonWrapper = styled(Button)(({ theme }) => ({
  width: '100%',
  backgroundColor: theme.palette.tertiary.main,
  borderRadius: theme.spacing(0.5),
  color: theme.palette.white.main,
  fontSize: theme.spacing(1.25),
  fontWeight: 400,
  lineHeight: 0,
  textTransform: 'capitalize',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  overflow: 'hidden',
  padding: theme.spacing(0),
  margin: theme.spacing(0),
  position: 'relative !important',
  transition: '200ms all ease-in-out !important',

  '.img-box': {
    width: '100%',
    maxWidth: theme.spacing(5),
    aspectRatio: '1/1',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    img: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center',
    },
  },

  '.text': {
    width: '100%',
    lineHeight: 1.4,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(0.5, 1.5),

    svg: {
      width: theme.spacing(1),
      height: theme.spacing(1),
      fill: theme.palette.white.main,
    },
  },

  '&:hover:not(:disabled)': {
    backgroundColor: theme.palette.oxfordBlue.main,
    transform: 'scale(0.95) !important',
  },

  '&:active:not(:disabled)': {
    transform: 'scale(0.9) !important',
  },

  '&:disabled': {
    opacity: `0.5 !important`,
    cursor: 'not-allowed !important',
    pointerEvents: 'all !important',
  },

  [theme.breakpoints.down('lg')]: {
    fontSize: theme.spacing(1.125),

    '.img-box': {
      maxWidth: theme.spacing(4),
    },

    '.text': {
      padding: theme.spacing(0.5, 1.25),

      svg: {
        width: theme.spacing(0.875),
        height: theme.spacing(0.875),
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    fontSize: theme.spacing(1),

    '.img-box': {
      maxWidth: theme.spacing(3),
    },

    '.text': {
      padding: theme.spacing(0.5, 1),

      svg: {
        width: theme.spacing(0.75),
        height: theme.spacing(0.75),
      },
    },
  },
}));

export default PromotionCategoryButtonWrapper;
