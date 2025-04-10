import { Box, styled } from '@mui/material';

const PageHeadingWrapper = styled(Box)(({ theme }) => ({
  '--height': theme.spacing(8.125),
  height: 'var(--height)',
  marginBottom: theme.spacing(2),
  
  '.page-heading-section': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    overflow: 'hidden',
    transition: '200ms all ease-in-out',
    
    '.page-heading-wrap': {
      width: '100%',
      margin: `${theme.spacing(0)} auto`,
      
      '.page-heading-box': {
        height: 'var(--height)',
        maxWidth: theme.layoutComponent.containerWidth,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: theme.spacing(1.25),
        padding: theme.spacing(0.5, 0),
        margin: `${theme.spacing(0)} auto`,

        '.page-heading-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.75),
          fontWeight: 600,
          lineHeight: 1.4,
          textTransform: 'capitalize',
          marginTop: 'auto',
          marginBottom: 'auto',
        },

        '.img-box': {
          width: theme.spacing(9.25),
          minWidth: theme.spacing(9.25),
          height: theme.spacing(9.25),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: theme.spacing(0.5),

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            mixBlendMode: 'luminosity',
          },

          svg: {
            width: '100%',
            height: '100%',
            fill: theme.palette.white.main,
            opacity: 0.2,
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '--height': theme.spacing(6.25),

    '.page-heading-section': {
      '.page-heading-wrap': {
        '.page-heading-box': {
          '.page-heading-text': {
            fontSize: theme.spacing(1.5),
          },
          
          '.img-box': {
            width: theme.spacing(6.75),
            minWidth: theme.spacing(6.75),
            height: theme.spacing(6.75),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '--height': theme.spacing(5.5),
    marginBottom: theme.spacing(1.5),

    '.page-heading-section': {
      '.page-heading-wrap': {
        '.page-heading-box': {
          '.page-heading-text': {
            fontSize: theme.spacing(1.25),
          },

          '.img-box': {
            width: theme.spacing(5.75),
            minWidth: theme.spacing(5.75),
            height: theme.spacing(5.75),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(1.25),
  },
}));

export default PageHeadingWrapper;
