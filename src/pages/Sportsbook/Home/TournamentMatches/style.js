import { Box, styled } from '@mui/material';

const SportsbookListWrapper = styled(Box)(({ theme }) => ({
  '& .sportsbook-list-wrap': {
    position: 'relative',
    '& .heading-filter-box': {
      position: 'absolute',
      top: theme.spacing(0),
      right: theme.spacing(0),
      '& .MuiTypography-subtitle1': {
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.625),
        fontWeight: '700',
        lineHeight: 'normal',
        letterSpacing: theme.spacing(0.063),
        textTransform: 'uppercase',
      },
      '& .MuiFormControlLabel-root': {
        '& .MuiCheckbox-root': {
          '& .MuiSvgIcon-root': {
            width: theme.spacing(1),
            height: theme.spacing(1),
          },
        },
        '& .MuiFormControlLabel-label': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.813),
          lineHeight: 'normal',
        },
      },
    },
    '& .load-more-btn': {
      width: '100%',
      backgroundColor: theme.palette.button.button_01,
      border: `1px solid ${ theme.palette.border.transparent }`,
      borderRadius: theme.spacing(0.5),
      color: theme.palette.button.contrastTextMain,
      fontSize: theme.spacing(0.625),
      fontWeight: '700',
      lineHeight: 'normal',
      letterSpacing: theme.spacing(0.063),
      textTransform: 'uppercase',
      padding: theme.spacing(1.125),
      margin: theme.spacing(0),
      transition: '300ms all',
      '&:hover': {
        backgroundColor: theme.palette.button.main,
        border: `1px solid ${ theme.palette.button.borderMain }`,
      },
      '&:active': {
        transform: 'scale(0.95)',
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
      minHeight: 'unset',
      padding: theme.spacing(0.75, 0),
      '&.Mui-expanded': {
        minHeight: 'unset',
      },
      '& .MuiAccordionSummary-content': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.875),
        margin: theme.spacing(0),
        '& .heading-leagues-box': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          '& .img-box': {
            width: theme.spacing(1.25),
            height: theme.spacing(1.25),
            borderRadius: theme.spacing(1.25),
            '& img': {
              width: '100%',
              maxWidth: '100%',
              height: 'auto',
            },
          },
          '& .text-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            '& .MuiTypography-subtitle1': {
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(0.875),
              fontWeight: '700',
              lineHeight: 'normal',
              letterSpacing: theme.spacing(0.063),
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            },
            '& .MuiTypography-subtitle2': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.813),
              lineHeight: 'normal',
            },
            '& svg': {
              width: theme.spacing(0.5),
              height: theme.spacing(0.5),
              fill: theme.palette.typographyText.textMain,
              transition: '300ms all',
            },
          },
        },
        '&.Mui-expanded': {
          margin: theme.spacing(0),
          '& .heading-leagues-box': {
            '& .text-box': {
              '& svg': {
                transform: 'rotate(-180deg)',
              },
            },
          },
        },
      },
    },
    '& .MuiAccordionDetails-root': {
      padding: theme.spacing(1, 0, 0),
      '& .sportsbook-list-box': {
        background: theme.palette.gradientColor.sportsbookList,
        border: `1px solid ${ theme.palette.border.light }`,
        borderRadius: theme.spacing(0.438),
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(1),
        padding: theme.spacing(1),
        marginBottom: theme.spacing(0.75),
        position: 'relative',
        '& .match-details-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.75),
          '& .date-time-text': {
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.625),
            fontWeight: '700',
            lineHeight: 'normal',
            letterSpacing: theme.spacing(0.063),
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            textAlign: 'center',
          },
          '& .MuiIconButton-root': {
            padding: theme.spacing(0.5),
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
          '& .team-details-wrap': {
            marginLeft: theme.spacing(2.5),
            '& .team-details-container': {
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing(1.25),
              '& .team-details-box': {
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing(0.75),
                '& .team-box': {
                  width: '100%',
                  maxWidth: theme.spacing(10),
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing(0.75),
                  '& .team-logo-box': {
                    width: theme.spacing(1.5),
                    minWidth: theme.spacing(1.5),
                    height: theme.spacing(1.5),
                    '& img': {
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'center',
                    },
                  },
                  '& .team-name': {
                    width: theme.spacing(7),
                    fontFamily: 'Aeonik-Regular',
                    color: theme.palette.typographyText.textMain,
                    fontSize: theme.spacing(0.875),
                    lineHeight: 'normal',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                    overflow: 'hidden',
                  },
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
          },
        },
        '& .odds-wrap': {
          width: '100%',
          maxWidth: theme.spacing(41.375),
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'normal',
          gap: theme.spacing(0.5),
          '& .odds-container': {
            width: '75.75%',
            '& .odds-box': {
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gridTemplateRows: 'repeat(2, 1fr)',
              gap: theme.spacing(0.5),
              '& .MuiButtonBase-root': {
                backgroundColor: theme.palette.solidColor.solidColor_03,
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
                  lineHeight: 'normal',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  transition: '300ms all',
                },
                '& .MuiTypography-subtitle2': {
                  fontFamily: 'Aeonik-Regular',
                  color: theme.palette.typographyText.text_01,
                  fontSize: theme.spacing(0.875),
                  lineHeight: 'normal',
                  textTransform: 'uppercase',
                  textAlign: 'center',
                  transition: '300ms all',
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
                  '& .MuiTypography-subtitle2': {
                    color: theme.palette.typographyText.textMain,
                  },
                },
              },
              // '&.two-column-market': {
              //   '& .MuiButtonBase-root:nth-child(even)': {
              //     gridRowStart: '2',
              //     gridRowEnd: '3',
              //   },
              // },
            },
          },
          '& .more-markets-btn': {
            width: '24.25%',
            minWidth: theme.spacing(6.25),
            backgroundColor: theme.palette.solidColor.solidColor_03,
            border: `1px solid ${ theme.palette.border.transparent }`,
            borderRadius: theme.spacing(0.5),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            gap: theme.spacing(0.25),
            padding: theme.spacing(0.75),
            margin: theme.spacing(0),
            transition: '300ms all',
            '& .MuiTypography-subtitle1': {
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.625),
              fontWeight: '700',
              lineHeight: 'normal',
              letterSpacing: theme.spacing(0.063),
              textTransform: 'uppercase',
              textAlign: 'center',
            },
            '& .MuiTypography-subtitle2': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(0.875),
              lineHeight: 'normal',
              textTransform: 'uppercase',
              textAlign: 'center',
            },
            '&:hover': {
              border: `1px solid ${ theme.palette.button.borderMain }`,
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .MuiAccordion-root': {
      '& .MuiAccordionDetails-root': {
        '& .sportsbook-list-box': {
          '& .match-details-box': {
            width: 'auto',
            '& .team-details-wrap': {
              marginLeft: theme.spacing(1),
              '& .team-details-container': {
                '& .team-details-box': {
                  alignItems: 'flex-start',
                  flexDirection: 'column',
                  gap: theme.spacing(0),
                  '& .score-box': {
                    marginLeft: theme.spacing(0.625),
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .MuiAccordion-root': {
      '& .MuiAccordionDetails-root': {
        '& .sportsbook-list-box': {
          padding: theme.spacing(3, 1, 1),
          '& .match-details-box': {
            '& .date-time-text': {
              position: 'absolute',
              top: theme.spacing(1),
              left: theme.spacing(1),
            },
            '& .MuiIconButton-root': {
              position: 'absolute',
              top: theme.spacing(0.5),
              right: theme.spacing(1),
            },
            '& .team-details-wrap': {
              marginLeft: theme.spacing(0),
              '& .team-box': {
                '& .team-name': {
                  fontSize: `${ theme.spacing(0.75) } !important`,
                },
              },
              '& .score-box': {
                '& .score-text': {
                  fontSize: `${ theme.spacing(0.75) } !important`,
                  '& svg': {
                    width: `${ theme.spacing(0.625) } !important`,
                    height: `${ theme.spacing(0.625) } !important`,
                  },
                },
              },
            },
          },
          '& .odds-wrap': {
            '& .odds-container': {
              '& .odds-box': {
                '& .MuiButtonBase-root': {
                  flexDirection: 'column',
                  gap: theme.spacing(0.25),
                },
              },
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .MuiAccordion-root': {
      '& .MuiAccordionDetails-root': {
        '& .sportsbook-list-box': {
          flexDirection: 'column',
          padding: theme.spacing(3, 0.75, 1),
          '& .match-details-box': {
            width: '100%',
            '& .date-time-text': {
              left: theme.spacing(0.75),
            },
            '& .MuiIconButton-root': {
              right: theme.spacing(0.75),
            },
            '& .team-details-wrap': {
              width: '100%',
              '& .team-details-container': {
                justifyContent: 'space-between',
                flexDirection: 'row',
                gap: theme.spacing(1),
                '& .team-details-box': {
                  width: `calc(50% - ${ theme.spacing(0.5) })`,
                  '& .team-box': {
                    maxWidth: 'unset',
                    '& .team-name': {
                      width: '100%',
                    },
                  },
                  '& .score-box': {
                    marginLeft: theme.spacing(2.25),
                  },
                },
              },
            },
          },
          '& .odds-wrap': {
            gap: theme.spacing(0.375),
            '& .odds-container': {
              width: '100%',
              gap: theme.spacing(0.375),
              '& .odds-box': {
                gap: theme.spacing(0.375),
                '& .MuiButtonBase-root': {
                  '& .MuiTypography-subtitle1, & .MuiTypography-subtitle2': {
                    fontSize: `${ theme.spacing(0.75) } !important`,
                  },
                },
              },
            },
            '& .more-markets-btn': {
              width: 'auto',
              minWidth: 'unset',
            },
          },
        },
      },
    },
  },
}));

export default SportsbookListWrapper;
