import { Box, styled } from '@mui/material';

const ExtramarketWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  overflow: 'hidden',
  margin: theme.spacing(0),
  '& .match-market-wrap': {
    background: `url('/assets/images/stock-images/market-bg.png'), ${ theme.palette.gradientColor.sportsbookList }`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    border: `1px solid ${ theme.palette.border.light }`,
    borderRadius: theme.spacing(0.5),
    padding: theme.spacing(2.75, 0.813, 0.75),
    marginBottom: theme.spacing(3),
    '& .team-details-wrap': {
      position: 'relative',
      '& .stats-btn': {
        padding: theme.spacing(0.5),
        position: 'absolute',
        top: theme.spacing(-1.5),
        right: theme.spacing(0.5),
        transition: '300ms all',
        '& svg': {
          width: theme.spacing(0.875),
          height: theme.spacing(0.875),
          fill: theme.palette.typographyText.textLight,
          transition: '300ms all',
        },
        '&:hover': {
          '& svg': {
            fill: theme.palette.typographyText.textActive,
          },
        },
        '&:active': {
          transform: 'scale(0.95)',
        },
      },
      '& .live-match': {
        width: theme.spacing(1.125),
        height: theme.spacing(1.125),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        '& svg': {
          fill: theme.palette.danger.main,
        },
      },
      '& .country-name': {
        marginTop: theme.spacing(0.4),
        color: `${ theme.palette.lightShade.light_09 } !important`,
      },
      '& .MuiTypography-h6': {
        color: theme.palette.warning.dark,
        fontSize: theme.spacing(0.625),
        fontWeight: '700',
        lineHeight: 'normal',
        letterSpacing: theme.spacing(0.063),
        textTransform: 'uppercase',
      },
      '& .team-details-container': {
        display: 'flex',
        justifyContent: 'center',
        gap: theme.spacing(1.25),
        marginTop: theme.spacing(1.125),
        marginBottom: theme.spacing(1),
        '& .team-details-box': {
          display: 'flex',
          gap: theme.spacing(0.75),
          flex: '1',
          '& .team-box': {
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            gap: theme.spacing(1.25),
            '& .team-score-box': {
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(1.25),
              '& .match-score-text': {
                minWidth: theme.spacing(4),
                height: theme.spacing(5),
                backgroundColor: theme.palette.button.transparent,
                border: `1px solid ${ theme.palette.border.light }`,
                borderRadius: theme.spacing(0.5),
                color: theme.palette.typographyText.textMain,
                fontSize: theme.spacing(2.5),
                fontWeight: '700',
                lineHeight: 'normal',
                textAlign: 'center',
                padding: theme.spacing(0.75),
              },
              '& .team-logo-box': {
                width: theme.spacing(4),
                minWidth: theme.spacing(4),
                height: theme.spacing(4),
                marginTop: 'auto',
                '& img': {
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  objectPosition: 'center',
                },

                '& .MuiAvatar-root': {
                  width: '100%',
                  height: '100%',
                },
              },
            },
            '& .team-text-box': {
              marginBottom: theme.spacing(0.5),
              '& .team-name': {
                fontFamily: 'Aeonik-Regular',
                color: theme.palette.typographyText.textMain,
                fontSize: theme.spacing(0.875),
                lineHeight: 'normal',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                marginBottom: theme.spacing(0.5),
              },
              '& .score-box': {
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing(0.75),
                '& .score-text': {
                  color: theme.palette.typographyText.textMain,
                  fontSize: theme.spacing(0.875),
                  lineHeight: 'normal',
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing(0.25),
                  '& svg': {
                    width: theme.spacing(0.75),
                    height: theme.spacing(0.75),
                    fill: theme.palette.typographyText.textMain,
                    '&.yellow-icon': {
                      fill: theme.palette.warning.main,
                    },
                    '&.red-icon': {
                      fill: theme.palette.danger.main,
                    },
                  },
                },
              },
            },
          },
          '&:first-of-type .team-box': {
            flexDirection: 'row-reverse',
            '& .team-score-box': {
              flexDirection: 'row-reverse',
            },
            '& .team-text-box': {
              '& .team-name': {
                textAlign: 'right',
              },
              '& .score-box': {
                justifyContent: 'flex-end',
              },
            },
          },
        },
        '& .hyphen-text': {
          height: '100%',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.625),
          fontWeight: '700',
          lineHeight: theme.spacing(0.75),
          textAlign: 'center',
          marginTop: theme.spacing(2.125),
        },
        '& .vs-text': {
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(2),
          lineHeight: 'normal',
          textLight: 'center',
          paddingTop: theme.spacing(1),
        },
      },
    },
  },
  '& .market-label': {
    backgroundColor: theme.palette.solidColor.solidColor_03,
    borderRadius: theme.spacing(2.125),
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(0.875),
    fontWeight: '700',
    lineHeight: 'normal',
    textAlign: 'center',
    display: 'inline-block',
    padding: theme.spacing(0.5, 0.75),
  },
  '& .odds-filter-btn-box': {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: theme.spacing(0.75),
    margin: theme.spacing(0, 0, 3, 0),
    '& .MuiButtonBase-root': {
      backgroundColor: theme.palette.button.button_01,
      border: `1px solid ${ theme.palette.button.borderLight }`,
      borderRadius: theme.spacing(2.75),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.75),
      flex: '1',
      padding: theme.spacing(0.813),
      margin: theme.spacing(0),
      transition: '300ms all',
      '& .MuiTypography-subtitle1': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(0.875),
        lineHeight: 'normal',
        textTransform: 'capitalize',
        transition: '300ms all',
      },
      '& .MuiTypography-subtitle2': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.813),
        lineHeight: 'normal',
        textTransform: 'capitalize',
        transition: '300ms all',
      },
      '&:hover': {
        border: `1px solid ${ theme.palette.button.borderMain }`,
        '& .MuiTypography-subtitle2': {
          color: theme.palette.typographyText.textMain,
        },
      },
      '&:active': {
        color: theme.palette.button.main,
        transform: 'scale(0.95)',
      },
      '&.selected, &.active': {
        backgroundColor: theme.palette.button.main,
        border: `1px solid ${ theme.palette.button.borderMain }`,
        '& .MuiTypography-root': {
          color: theme.palette.typographyText.textMain,
        },
      },
    },
  },
  '& .MuiAccordion-root': {
    backgroundColor: theme.palette.solidColor.transparent,
    backgroundImage: 'none',
    borderRadius: theme.spacing(0),
    boxShadow: theme.customShadows[ 0 ],
    margin: theme.spacing(0, 0, 3, 0),
    '&::before': {
      display: 'none',
    },
    '&.Mui-expanded': {
      backgroundColor: theme.palette.solidColor.transparent,
      margin: theme.spacing(0, 0, 3, 0),
    },
    '& .MuiAccordionSummary-root': {
      width: 'fit-content',
      minHeight: 'unset',
      padding: theme.spacing(0),
      '&.Mui-expanded': {
        minHeight: 'unset',
      },
      '& .MuiAccordionSummary-content': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.875),
        margin: theme.spacing(0),
        '& .text-box': {
          backgroundColor: theme.palette.solidColor.solidColor_03,
          borderRadius: theme.spacing(2.125),
          padding: theme.spacing(0.5, 0.75),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          '& .MuiTypography-subtitle1': {
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.875),
            fontWeight: '700',
            lineHeight: 'normal',
            letterSpacing: theme.spacing(0.063),
            textTransform: 'capitalize',
          },
          '& svg': {
            width: theme.spacing(0.5),
            height: theme.spacing(0.5),
            fill: theme.palette.typographyText.textMain,
            transition: '300ms all',
          },
        },
        '&.Mui-expanded': {
          margin: theme.spacing(0),
          '& .text-box': {
            '& svg': {
              transform: 'rotate(-180deg)',
            },
          },
        },
      },
    },
    '& .MuiAccordionDetails-root': {
      padding: theme.spacing(0),
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .match-market-wrap': {
      '& .team-details-wrap': {
        '& .team-details-container': {
          '& .team-details-box': {
            display: 'flex',
            gap: theme.spacing(0.75),
            flex: '1',
            '& .team-box': {
              alignItems: 'flex-start',
              flexDirection: 'column',
              '& .team-score-box': {
                '& .match-score-text': {
                  minWidth: theme.spacing(3),
                  height: theme.spacing(3.75),
                  fontSize: theme.spacing(1.75),
                  padding: theme.spacing(0.5),
                },
                '& .team-logo-box': {
                  width: theme.spacing(2.5),
                  minWidth: theme.spacing(2.5),
                  height: theme.spacing(2.5),
                },
              },
              '& .team-text-box': {
                marginLeft: theme.spacing(1.5),
              },
            },
            '&:first-of-type .team-box': {
              alignItems: 'flex-end',
              flexDirection: 'column',
              '& .team-score-box': {
                flexDirection: 'row-reverse',
              },
              '& .team-text-box': {
                marginLeft: theme.spacing(0),
                marginRight: theme.spacing(1.5),
              },
            },
          },
          '& .vs-text': {
            fontSize: theme.spacing(1.5),
            paddingTop: theme.spacing(0.75),
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .odds-filter-btn-box': {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .match-market-wrap': {
      '& .team-details-wrap': {
        '& .team-details-container': {
          gap: theme.spacing(0.75),
          '& .team-details-box': {
            display: 'flex',
            gap: theme.spacing(0.75),
            flex: '1',
            '& .team-box': {
              alignItems: 'flex-start',
              flexDirection: 'column',
              '& .team-score-box': {
                gap: theme.spacing(0.75),
                '& .team-logo-box': {
                  width: theme.spacing(2.5),
                  minWidth: theme.spacing(2.5),
                  height: theme.spacing(2.5),
                },
              },
              '& .team-text-box': {
                marginLeft: theme.spacing(0),
                '& .team-name': {
                  fontSize: theme.spacing(0.75),
                },
              },
            },
            '&:first-of-type .team-box': {
              alignItems: 'flex-end',
              flexDirection: 'column',
              '& .team-score-box': {
                flexDirection: 'row-reverse',
              },
              '& .team-text-box': {
                marginLeft: theme.spacing(0),
                marginRight: theme.spacing(0),
              },
            },
          },
          '& .vs-text': {
            fontSize: theme.spacing(1),
            paddingTop: theme.spacing(1.125),
          },
        },
      },
    },
    '& .odds-filter-btn-box': {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  },
}));

const ExtraMarketGridWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .market-grid-header': {
    backgroundColor: theme.palette.solidColor.solidColor_03,
    borderRadius: theme.spacing(0.5),
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing(0.75),
    margin: theme.spacing(0.75, 0),
    '& .MuiTypography-root': {
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(0.875),
      lineHeight: 'normal',
      textAlign: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing(0.813),
      '&:first-of-type': {
        gridColumnStart: '2',
      },
    },
  },
  '& .market-grid-body': {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing(0.75),
    margin: theme.spacing(0.75, 0),
    '& .MuiTypography-caption': {
      backgroundColor: theme.palette.solidColor.light,
      borderRadius: theme.spacing(0.5),
      fontFamily: 'Aeonik-Bold',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(0.813),
      lineHeight: 'normal',
      textTransform: 'uppercase',
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(1.063),
    },
    '&.two-column': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '& .MuiButtonBase-root': {
      backgroundColor: theme.palette.solidColor.light,
      border: `1px solid ${ theme.palette.border.transparent }`,
      borderRadius: theme.spacing(0.5),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.75),
      flex: '1',
      padding: theme.spacing(0.75),
      margin: theme.spacing(0),
      transition: '300ms all',
      '& .MuiTypography-subtitle1': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.875),
        lineHeight: '1.3',
        textTransform: 'uppercase',
        textAlign: 'center',
      },
      '& .MuiTypography-subtitle2': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.text_01,
        fontSize: theme.spacing(0.875),
        lineHeight: '1.3',
        textTransform: 'uppercase',
        textAlign: 'center',
      },
      '&:hover': {
        border: `1px solid ${ theme.palette.button.borderMain }`,
      },
      '&:active': {
        transform: 'scale(0.95)',
      },
      '&.selected, &.active': {
        backgroundColor: theme.palette.button.main,
        border: `1px solid ${ theme.palette.button.borderMain }`,
        '& .MuiTypography-root': {
          color: theme.palette.typographyText.textMain,
        },
      },
      '& .MuiCircularProgress-root': {
        width: `${ theme.spacing(0.9) } !important`,
        height: `${ theme.spacing(0.9) } !important`,
      },
      '& svg': {
        color: theme.palette.lightShade.main,
        fill: theme.palette.lightShade.main,
        width: theme.spacing(0.9),
        height: theme.spacing(0.9),
        // margin: theme.spacing(0.313)
      },
      '&.animation-green': {
        '&.MuiButton-root': {
          width: '100%',
          position: 'relative',
          '&::before': {
            content: "''",
            right: '-3px',
            top: '0',
            width: '0',
            height: '0',
            position: 'absolute',
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '6px solid green',
            transform: 'rotate(-135deg)',
            animation: 'blink 800ms 6',
            opacity: 0,
            // inset: 0,
          },
        },
      },
      '&.animation-red': {
        '&.MuiButton-root': {
          width: '100%',
          position: 'relative',
          '&::after': {
            content: "''",
            right: '-3px',
            bottom: '0',
            width: '0',
            height: '0',
            position: 'absolute',
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: `6px solid red`,
            transform: 'rotate(-50deg)',
            animation: 'blink 800ms 6',
            opacity: 0,
            // inset: 0,
          },
        },
      },
      '@keyframes blink': {
        '0%': {
          opacity: 0,
        },
        '49%': {
          opacity: 0,
        },
        '99%': {
          opacity: 1,
        },
        '100%': {
          opacity: 0,
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .market-grid-body': {
      '& .MuiButtonBase-root': {
        '& .MuiTypography-subtitle1': {
          fontSize: theme.spacing(0.75),
        },
        '& .MuiTypography-subtitle2': {
          fontSize: theme.spacing(0.75),
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .market-grid-body': {
      '& .MuiButtonBase-root': {
        '& .MuiTypography-subtitle1': {
          fontSize: theme.spacing(0.625),
        },
        '& .MuiTypography-subtitle2': {
          fontSize: theme.spacing(0.625),
        },
      },
    },
  },
}));

export { ExtraMarketGridWrapper, ExtramarketWrapper };
