import { Card, styled } from '@mui/material';

const FeatureCardWrapper = styled(Card)(({ theme }) => ({
  '&.feature-card': {
    '--img-box-width': theme.spacing(5),
    width: '100%',
    backgroundColor: 'transparent',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center bottom',
    borderRadius: theme.spacing(0.75),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    overflow: 'hidden',
    cursor: 'pointer',
    padding: theme.spacing(1),
    position: 'relative',
    transition: '200ms all ease-in-out',

    '.text-wrap': {
      width: 'calc(100% - var(--img-box-width))',
      height: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      flexDirection: 'column',
      gap: theme.spacing(0.75),

      '.text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `auto ${theme.spacing(0)}`,

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 700,
          lineHeight: 1.4,
        },

        '.para-text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },
      },

      button: {
        padding: `${theme.spacing(0.5, 0.75)} !important`,
        margin: `auto ${theme.spacing(0)}`,
      },
    },

    '.img-box': {
      width: 'var(--img-box-width)',
      height: 'var(--img-box-width)',

      img: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'center',
        transition: '200ms all ease-in-out',
      },
    },

    '&.feature-card-large': {
      '--img-box-width': theme.spacing(6.5),

      '.img-box': {
        width: 'var(--img-box-width)',
        height: theme.spacing(7.5),
      },
    },

    '&:hover': {
      '.img-box': {
        img: {
          transform: 'scale(1.1)',
        },
      },
    },
  },
}));

export default FeatureCardWrapper;
