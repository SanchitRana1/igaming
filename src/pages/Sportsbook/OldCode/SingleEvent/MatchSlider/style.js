import { Box, styled } from '@mui/material';

const MatchSliderWrapper = styled(Box)(({ theme }) => ({
  '& .match-slider-wrap': {
    margin: theme.spacing(0, 0, 2.5),
    '& .match-slider-box': {
      display: 'flex',
      justifyContent: 'space-between',
      gap: theme.spacing(0.75),
      '& .embla': {
        width: `calc(100% - ${ theme.spacing(8) })`,
        borderRadius: theme.spacing(0.5),
        overflow: 'hidden',
        margin: 'auto',
        '& .embla__container': {
          display: 'flex',
          gap: theme.spacing(0.75),
          '& .embla__slide': {
            minWidth: theme.spacing(0),
            flex: '0 0 14%',
          },
        },
      },
      '& .embla__button': {
        width: theme.spacing(3.25),
        height: theme.spacing(5.5),
        backgroundColor: theme.palette.button.transparent,
        border: `1px solid ${ theme.palette.border.light }`,
        borderRadius: theme.spacing(0.5),
        padding: theme.spacing(0.75),
        '&.embla__button--prev:active': {
          transform: `translateX(${ theme.spacing(0) })`,
          '& svg': {
            transform: `translateX(${ theme.spacing(-0.5) })`,
          },
        },
        '&.embla__button--next:active': {
          transform: `translateX(${ theme.spacing(0) })`,
          '& svg': {
            transform: `translateX(${ theme.spacing(0.5) })`,
          },
        },
        '&.Mui-disabled:hover': {
          pointerEvents: 'all',
          cursor: 'no-drop',
          '&:hover': {
            backgroundColor: theme.palette.button.transparent,
          },
          '&:active': {
            '& svg': {
              transform: `translateX(${ theme.spacing(0) })`,
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('xl') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 17%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 15%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('lg') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 18%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          width: '100%',
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 22%',
            },
          },
        },
        '& .embla__button': {
          display: 'none',
        },
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 28%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 44%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .match-slider-wrap': {
      '& .match-slider-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 54%',
            },
          },
        },
      },
    },
  },
}));

const MatchCardWrapper = styled(Box)(({ theme }) => ({
  '& .MuiCard-root': {
    height: theme.spacing(5.5),
    backgroundColor: theme.palette.solidColor.light,
    border: `1px solid ${ theme.palette.border.main }`,
    borderRadius: theme.spacing(0.5),
    padding: theme.spacing(0),
    '& .MuiCardContent-root': {
      height: theme.spacing(5.5),
      padding: theme.spacing(0.75, 1),
      position: 'relative',
      '& .live-match': {
        width: theme.spacing(1.125),
        height: theme.spacing(1.125),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: theme.spacing(0.25),
        right: theme.spacing(0.5),
        '& svg': {
          fill: theme.palette.danger.main,
        },
      },
      '& .MuiTypography-h6': {
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.625),
        fontWeight: '700',
        lineHeight: 'normal',
        letterSpacing: theme.spacing(0.063),
        textTransform: 'uppercase',
      },
      '& .MuiList-root': {
        marginTop: theme.spacing(0.25),
        '& .MuiListItem-root': {
          padding: theme.spacing(0),
          margin: theme.spacing(0.5, 0, 0),
          '& .MuiListItemText-root': {
            display: 'flex',
            gap: theme.spacing(0.5),
            margin: theme.spacing(0),
            '& .MuiListItemText-primary': {
              fontFamily: 'Aeonik-Bold',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.875),
              lineHeight: 'normal',
            },
            '& .MuiListItemText-secondary': {
              fontFamily: 'Aeonik-Bold',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(0.813),
              lineHeight: 'normal',
            },
          },
        },
      },
    },
    '&.match-live': {
      '& .MuiCardContent-root': {
        '& .MuiTypography-h6': {
          color: theme.palette.warning.dark,
        },
      },
    },
  },
}));

export { MatchCardWrapper, MatchSliderWrapper };
