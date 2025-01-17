import { Box, styled } from '@mui/material';

const HomeWrapper = styled(Box)(({ theme }) => ({
  '& .home-banner-wrap': {
    marginBottom: theme.spacing(3.5),
    '& .home-banner-box': {
      position: 'relative',
      '& picture': {
        borderRadius: theme.spacing(0.5),
        lineHeight: theme.spacing(0),
        display: 'block',
        overflow: 'hidden',
      },
      '& img': {
        width: '100%',
        maxWidth: '100%',
        height: 'auto',
      },
      '& .banner-text-box': {
        position: 'absolute',
        top: '50%',
        left: theme.spacing(2),
        transform: 'translateY(-50%)',
        '& .MuiTypography-subtitle1': {
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(2),
          fontWeight: '700',
          lineHeight: 'normal',
          textShadow: theme.textShadows[ 1 ],
          marginBottom: theme.spacing(0.25),
        },
        '& .MuiTypography-subtitle2': {
          color: theme.palette.typographyText.textActive,
          fontSize: theme.spacing(1.25),
          fontWeight: '400',
          lineHeight: 'normal',
          textShadow: theme.textShadows[ 1 ],
          marginBottom: theme.spacing(0),
        },
      },
      '& .embla': {
        overflow: 'hidden',
        paddingTop: theme.spacing(0.625),
        paddingRight: theme.spacing(1.75),
        marginRight: theme.spacing(-1.75),
        '& .embla__container': {
          display: 'flex',
          // gap: theme.spacing(1),
          '& .embla__slide': {
            padding: theme.spacing(0, 0.2),
            minWidth: theme.spacing(0),
            flex: '0 0 23%',
          },
        },
      },
    },
  },
  '& .home-bets-wrap': {
    marginBottom: theme.spacing(2.375),
  },
  '& .tabs-heading': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    overflow: 'hidden',
    marginBottom: theme.spacing(0.875),
    '& .title-text': {
      fontFamily: 'IBM Plex Sans',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(1),
      fontWeight: '700',
      lineHeight: theme.spacing(1.138),
      letterSpacing: theme.spacing(0.031),
      textTransform: 'uppercase',
    },
    '& .MuiTabs-root': {
      width: '100%',
      minHeight: 'unset',
      '& .MuiTabScrollButton-root': {
        backgroundColor: theme.palette.button.dark,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.button.contrastTextActive,
        '&.MuiTabScrollButton-horizontal': {
          width: theme.spacing(1.25),
          '&:first-of-type': {
            marginRight: theme.spacing(0.5),
          },
          '&:last-of-type': {
            marginLeft: theme.spacing(0.5),
          },
        },
        '&.MuiTabScrollButton-vertical': {
          height: theme.spacing(1.25),
          '&:first-of-type': {
            marginTop: theme.spacing(0.5),
          },
          '&:last-of-type': {
            marginBottom: theme.spacing(0.5),
          },
        },
        '&.Mui-disabled': {
          display: 'none',
        },
      },
      '& .MuiTabs-flexContainer': {
        justifyContent: 'flex-end',
      },
      '& .MuiTab-root': {
        minHeight: 'unset',
        fontFamily: 'IBM Plex Sans',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.875),
        fontWeight: '700',
        lineHeight: theme.spacing(0.975),
        letterSpacing: theme.spacing(0.031),
        textTransform: 'uppercase',
        padding: theme.spacing(0.688),
        transition: '300ms all',
        '&:hover': {
          color: theme.palette.typographyText.textMain,
        },
        '&.Mui-selected': {
          color: theme.palette.typographyText.textActive,
        },
      },
      '& .MuiTabs-indicator': {
        display: 'none',
      },
    },
    '& .tabs-menu-btn': {
      color: theme.palette.button.contrastTextActive,
      fill: theme.palette.button.contrastTextActive,
      fontSize: theme.spacing(0.875),
      fontWeight: '700',
      lineHeight: 'normal',
      letterSpacing: theme.spacing(0.063),
      textTransform: 'uppercase',
      gap: theme.spacing(0.5),
      '& .MuiButton-endIcon': {
        width: theme.spacing(0.75),
        height: theme.spacing(0.75),
        margin: theme.spacing(0),
      },
    },
  },
  '& .bets-table-wrap': {
    height: theme.spacing(37.813),
    [ theme.breakpoints.down('md') ]: {
      height: theme.spacing(32.813),
    },
    overflow: 'auto hidden',
    '& .animated-table': {
      minHeight: '30%',
      position: 'relative',
      '& thead': {
        '& tr': {
          backgroundColor: theme.palette.solidColor.dark,
          zIndex: '3',
          position: 'relative',
        },
      },
      '&::after': {
        content: '""',
        width: '100%',
        height: '30%',
        background: theme.palette.gradientColor.tableFadeBottom,
        pointerEvents: 'none',
        position: 'absolute',
        left: theme.spacing(0),
        bottom: theme.spacing(0),
      },
      '& .table-head': {
        position: 'relative',
        zIndex: 2,
      },
      '& .table-animation:nth-of-type(2n + 1)': {
        animation: '500ms ease-out 0s 1 normal none running tAnimation',
      },
      '& .table-animation:nth-of-type(2n)': {
        animation: '500ms ease-out 0s 1 normal none running hideAnimation',
      },
    },
    '@keyframes hideAnimation': {
      '0%': {
        transform: 'translateY(-100%)',
      },
    },
    '@keyframes tAnimation': {
      '0%': {
        transform: 'translateY(-100%)',
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 23%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 23%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 23%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .banner-text-box': {
          width: '58%',
          '& .MuiTypography-subtitle1': {
            fontSize: theme.spacing(1.5),
            marginBottom: theme.spacing(0.5),
          },
          '& .MuiTypography-subtitle2': {
            fontSize: theme.spacing(1),
          },
        },
        '& .embla': {
          paddingRight: theme.spacing(1),
          marginRight: theme.spacing(-1),
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 28%',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .home-banner-wrap': {
      '& .home-banner-box': {
        '& .embla': {
          '& .embla__container': {
            '& .embla__slide': {
              flex: '0 0 42%',
            },
          },
        },
      },
    },
  },
}));

export default HomeWrapper;
