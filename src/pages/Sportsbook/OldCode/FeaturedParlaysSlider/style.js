import { Box, styled } from '@mui/material';

const FeaturedParlaysSliderWrapper = styled(Box)(({ theme }) => ({
  '& .featured-parlays-slider-wrap': {
    margin: theme.spacing(0, 0, 2.5),
    '& .featured-parlays-slider-box': {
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
          gap: theme.spacing(0.75),
          '& .embla__slide': {
            minWidth: theme.spacing(0),
            flex: '0 0 23.5%',
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .featured-parlays-slider-wrap': {
      '& .featured-parlays-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 26.25%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .featured-parlays-slider-wrap': {
      '& .featured-parlays-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 35.75%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .featured-parlays-slider-wrap': {
      '& .featured-parlays-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 48%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .featured-parlays-slider-wrap': {
      '& .featured-parlays-slider-box': {
        '& .embla': {
          paddingRight: theme.spacing(1),
          marginRight: theme.spacing(-1),
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 78%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .featured-parlays-slider-wrap': {
      '& .featured-parlays-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 94%',
            },
          },
        },
      },
    },
  },
}));

const HeadingFeaturedParlaysSliderWrapper = styled(Box)(({ theme }) => ({
  '& .MuiTypography-root, & .MuiTypography-h2': {
    fontFamily: 'Aeonik-Bold',
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(2.5),
    fontWeight: '700',
    lineHeight: theme.spacing(2.875),
    letterSpacing: theme.spacing(0.031),
    fontStyle: 'italic',
    textTransform: 'capitalize',
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .MuiTypography-root, & .MuiTypography-h2': {
      fontSize: theme.spacing(1.5),
      lineHeight: theme.spacing(1.875),
    },
  },
}));

export { HeadingFeaturedParlaysSliderWrapper, FeaturedParlaysSliderWrapper };
