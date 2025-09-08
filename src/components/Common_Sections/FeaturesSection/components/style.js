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
    gap: theme.spacing(0.5),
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
          WebkitLineClamp: '2',
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
        },

        '.para-text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          WebkitLineClamp: '2',
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
        },
      },

      button: {
        padding: `${theme.spacing(0.5, 0.75)} !important`,
        margin: `auto ${theme.spacing(0)}`,
      },
    },

    '.img-box': {
      width: 'var(--img-box-width)',
      aspectRatio: '1/1',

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
        aspectRatio: '104/120',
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

  [theme.breakpoints.down('lg')]: {
    '&.feature-card': {
      '--img-box-width': theme.spacing(4),

      '.text-wrap': {
        width: 'calc(100% - var(--img-box-width))',
        gap: theme.spacing(0.5),

        '.text-box': {
          '.title-text': {
            fontSize: theme.spacing(1.125),
          },
        },
      },

      '&.feature-card-large': {
        '--img-box-width': theme.spacing(5),
      },

      '&:not(.feature-card-large)': {
        alignItems: 'center',
        flexDirection: 'column-reverse',

        '.text-wrap': {
          width: '100%',

          '.text-box': {
            margin: `auto auto ${theme.spacing(0)}`,

            '.title-text, .para-text': {
              width: '100%',
              textAlign: 'center',
            },
          },

          button: {
            width: '100%',
            margin: `${theme.spacing(0)} auto`,
          },
        },

        '.img-box': {
          margin: `${theme.spacing(0)} auto`,
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '&.feature-card': {
      padding: theme.spacing(0.75),

      '.text-wrap': {
        '.text-box': {
          '.title-text': {
            fontSize: theme.spacing(1),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '&.feature-card': {
      '&.feature-card-large': {
        '--img-box-width': theme.spacing(4),
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '&.feature-card': {
      '.text-wrap': {
        '.text-box': {
          '.title-text': {
            fontSize: theme.spacing(0.875),
          },

          '.para-text': {
            fontSize: theme.spacing(0.75),
          },
        },
      },

      '&.feature-card-large': {
        alignItems: 'center',
        flexDirection: 'column-reverse',

        '.text-wrap': {
          width: '100%',

          '.text-box': {
            margin: `auto auto ${theme.spacing(0)}`,

            '.title-text, .para-text': {
              width: '100%',
              textAlign: 'center',
            },
          },

          button: {
            width: '100%',
            margin: `${theme.spacing(0)} auto`,
          },
        },

        '.img-box': {
          aspectRatio: '1/1',
          margin: `${theme.spacing(0)} auto`,
        },
      },
    },
  },
}));

export default FeatureCardWrapper;
