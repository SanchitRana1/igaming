import { Box, styled } from '@mui/material';

const BonusesWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.bonuses-section': {
    '.bonuses-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.bonuses-box': {
        '.bonuses-grid': {
          '--bonuses-grid-number': '5',
          '--bonuses-grid-gap': theme.spacing(2),
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--bonuses-grid-number), 1fr)',
          gap: 'var(--bonuses-grid-gap)',
        },

        '.bonus-card': {
          backgroundColor: theme.palette.oxfordBlue.main,
          borderBottom: `5px solid ${theme.palette.indigoRainbow.main}`,
          borderRadius: theme.spacing(0.75),
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(2),
          padding: theme.spacing(1),

          '.img-box': {
            width: theme.spacing(6.625),
            minWidth: theme.spacing(6.625),
            height: theme.spacing(6.625),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: 'auto',

            svg: {
              width: '100%',
              height: '100%',
              fill: theme.palette.secondary.dark,
            },

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },

          '.text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.5),

            '.title-text': {
              width: '100%',
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: theme.spacing(0.5),
            },

            '.para-text': {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },

          '.btn-box': {
            width: '100%',

            button: {
              width: '100%',
            },
          },

          '.info-icon-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            svg: {
              width: '100%',
              height: '100%',
              fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            },

            img: {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              opacity: '0.75',
              filter:
                'brightness(0) saturate(100%) invert(100%) sepia(2%) saturate(66%) hue-rotate(125deg) brightness(117%) contrast(87%)',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.bonuses-section': {
      '.bonuses-wrap': {
        '.bonuses-box': {
          '.bonuses-grid': {
            '--bonuses-grid-gap': theme.spacing(1),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.bonuses-section': {
      '.bonuses-wrap': {
        '.bonuses-box': {
          '.bonuses-grid': {
            '--bonuses-grid-gap': theme.spacing(0.75),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.bonuses-section': {
      '.bonuses-wrap': {
        '.bonuses-box': {
          '.bonuses-grid': {
            '--bonuses-grid-number': '1',
          },
        },
      },
    },
  },
}));

export default BonusesWrapper;
