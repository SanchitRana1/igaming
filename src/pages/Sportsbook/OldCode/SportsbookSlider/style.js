import { Box, styled } from '@mui/material';

const SportsbookSliderWrapper = styled(Box)(({ theme }) => ({
  '& .sportsbook-slider-wrap': {
    margin: theme.spacing(0, 0, 2.5),
    '& .sportsbook-slider-box': {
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
    '& .sportsbook-slider-wrap': {
      '& .sportsbook-slider-box': {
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
    '& .sportsbook-slider-wrap': {
      '& .sportsbook-slider-box': {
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
    '& .sportsbook-slider-wrap': {
      '& .sportsbook-slider-box': {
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
    '& .sportsbook-slider-wrap': {
      '& .sportsbook-slider-box': {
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
    '& .sportsbook-slider-wrap': {
      '& .sportsbook-slider-box': {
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

const HeadingSportsbookSliderWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.188),
  '& .heading-box': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    '& .MuiSvgIcon-root': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      '& svg': {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
      },
    },
    '& .MuiTypography-root, & .MuiTypography-h2': {
      fontFamily: 'IBM Plex Sans',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(0.875),
      fontWeight: '700',
      lineHeight: theme.spacing(1.138),
      letterSpacing: theme.spacing(0.031),
      textTransform: 'uppercase',
    },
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
  '& .label-text': {
    color: theme.palette.typographyText.textLight,
    fontSize: theme.spacing(0.75),
    fontWeight: '700',
    lineHeight: theme.spacing(0.975),
    letterSpacing: theme.spacing(0.031),
    textTransform: 'uppercase',
  },
  [ theme.breakpoints.down('sm') ]: {
    gap: theme.spacing(0.75),
  },
}));

export { HeadingSportsbookSliderWrapper, SportsbookSliderWrapper };
