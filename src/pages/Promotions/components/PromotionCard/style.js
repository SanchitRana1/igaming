import { Box, styled } from '@mui/material';

const PromotionCardWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  backgroundColor: theme.palette.oxfordBlue.main,
  borderRadius: theme.spacing(0.75),
  overflow: 'hidden',
  
  '.img-wrap': {
    padding: theme.spacing(1.5, 1.5, 0, 1.5),

    '.img-box': {
      width: '100%',
      maxWidth: theme.spacing(13.75),
      border: `1px solid ${theme.palette.white.main}`,
      borderBottom: 0,
      borderRadius: theme.spacing(0.5, 0.5, 0, 0),
      aspectRatio: '220/162',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      margin: `${theme.spacing(0)} auto`,

      'img': {
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        objectFit: 'cover',
        objectPosition: 'center',
      }
    },
  },

  '.text-box': {
    backgroundColor: theme.palette.tertiary.main,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.25),
    padding: theme.spacing(1),

    '.date-time-text': {
      width: '100%',
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
    },

    '.amount-text': {
      width: '100%',
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.25),
      fontWeight: 600,
      lineHeight: 1.4,
    }
  },
  
  [theme.breakpoints.down('lg')]: {
    '.text-box': {
      '.amount-text': {
        fontSize: theme.spacing(1.125),
      }
    },
  },
  
  [theme.breakpoints.down('md')]: {
    '.img-wrap': {
      padding: theme.spacing(1.25, 1.25, 0, 1.25),
    },

    '.text-box': {
      '.amount-text': {
        fontSize: theme.spacing(1),
      }
    },
  },
  
  [theme.breakpoints.down('sm')]: {
    '.img-wrap': {
      padding: theme.spacing(0.75, 0.75, 0, 0.75),
    },

    '.text-box': {
      padding: theme.spacing(0.75),

      '.date-time-text': {
        fontSize: theme.spacing(0.75),
      },

      '.amount-text': {
        fontSize: theme.spacing(0.875),
      }
    },
  },
  
  [theme.breakpoints.down('xs')]: {
    '.img-wrap': {
      padding: theme.spacing(0.25, 0.25, 0, 0.25),
    }
  },
}));

export default PromotionCardWrapper;
