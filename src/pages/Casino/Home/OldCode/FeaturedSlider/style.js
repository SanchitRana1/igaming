import { Box, styled } from '@mui/material';

const FeaturedSliderWrapper = styled(Box)(({ theme }) => ({
  '& .games-slider-wrap': {
    margin: theme.spacing(0, 0, 2.5),
    '& .game-slider-box': {
      '& .slider-header-wrap': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(1.25),
        marginBottom: theme.spacing(0.25),
      },
      '& .embla': {
        overflow: 'hidden',
        paddingTop: theme.spacing(0.625),
        paddingRight: theme.spacing(1.75),
        marginRight: theme.spacing(-1.75),
        '& .embla__container': {
          display: 'flex',
          gap: theme.spacing(1),
          '& .embla__slide': {
            minWidth: theme.spacing(0),
            flex: '0 0 33%',
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .games-slider-wrap': {
      '& .game-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 25%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .games-slider-wrap': {
      '& .game-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 35%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .games-slider-wrap': {
      '& .game-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 40%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .games-slider-wrap': {
      '& .game-slider-box': {
        '& .embla': {
          paddingRight: theme.spacing(1),
          marginRight: theme.spacing(-1),
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 50%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .games-slider-wrap': {
      '& .game-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 75%',
            },
          },
        },
      },
    },
  },
}));

const HeadingFeaturedSliderWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-end',
  gap: theme.spacing(1.188),
  '& .MuiTypography-root, & .MuiTypography-h2': {
    fontFamily: 'IBM Plex Sans',
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(0.875),
    fontWeight: '700',
    lineHeight: theme.spacing(1.138),
    letterSpacing: theme.spacing(0.031),
    textTransform: 'uppercase',
  },
  '& .text-btn': {
    fontFamily: 'IBM Plex Sans',
    color: theme.palette.typographyText.textActive,
    fontSize: theme.spacing(0.75),
    fontWeight: '700',
    lineHeight: theme.spacing(0.975),
    letterSpacing: theme.spacing(0.031),
    cursor: 'pointer',
    '&:hover': {
      color: theme.palette.typographyText.textMain,
    },
  },
}));

export { HeadingFeaturedSliderWrapper, FeaturedSliderWrapper };
