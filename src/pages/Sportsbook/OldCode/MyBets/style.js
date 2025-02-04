import { Box, styled } from '@mui/material';

const MyBetsWrapper = styled(Box)(({ theme }) => ({
  // width: '100%',
  // maxWidth: `calc(100% - ${ theme.spacing(16.25) })`,
  // margin: theme.spacing(0),
  '& .heading-box': {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    marginBottom: theme.spacing(1.25),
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
      fontFamily: 'Aeonik-Bold',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(1.5),
      fontWeight: '700',
      lineHeight: theme.spacing(1.75),
      letterSpacing: theme.spacing(0.063),
      textTransform: 'capitalize',
    },
  },
  '& .mybets-table-wrap': {
    background: `url('/assets/images/stock-images/market-bg.png'), ${ theme.palette.gradientColor.sportsbookCard }`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    backgroundAttachment: 'fixed',
    border: `1px solid ${ theme.palette.border.light }`,
    borderRadius: theme.spacing(0.5),
    boxShadow: theme.customShadows[ 0 ],
    marginBottom: theme.spacing(1.25),
    transition: '300ms all',
    '& .MuiTableContainer-root': {
      backgroundColor: theme.palette.solidColor.transparent,
      paddingBottom: theme.spacing(0),
      '& .MuiTable-root': {
        '& .MuiTableHead-root': {
          '& .MuiTableRow-root': {
            borderBottom: `1px solid ${ theme.palette.border.main }`,
            '& .MuiTableCell-root': {
              '&.transaction-cell': {
                width: '100%',
              },
            },
          },
        },
        '& .MuiTableBody-root': {
          '& .MuiTableRow-root': {
            '&:last-child': {
              borderBottom: theme.spacing(0),
            },
          },
        },
      },
    },
  },
  '& .mybets-cards-wrap': {
    '& .MuiCard-root': {
      height: '100%',
      background: `${ theme.palette.gradientColor.myBetsCard }, ${ theme.palette.solidColor.solidColor_03 }`,
      border: `1px solid ${ theme.palette.border.light }`,
      borderRadius: theme.spacing(0.438),
      display: 'flex',
      flexDirection: 'column',
      '& .MuiCardHeader-root': {
        width: '100%',
        padding: theme.spacing(0),
        '& .MuiCardHeader-content': {
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(1),
          padding: theme.spacing(0.75, 1, 0.625),
          '& .bet-type-box': {
            display: 'flex',
            flexWrap: 'wrap',
            gap: theme.spacing(0.313),
            '& .text-1': {
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(0.75),
              fontWeight: '400',
              lineHeight: theme.spacing(0.875),
            },
            '& .text-2': {
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.75),
              fontWeight: '400',
              lineHeight: theme.spacing(0.875),
            },
          },
          '& .status-text': {
            fontSize: theme.spacing(0.75),
            fontWeight: '700',
            lineHeight: theme.spacing(0.875),
            textTransform: 'uppercase',
            textAlign: 'right',
            '&.live-status': {
              color: theme.palette.typographyText.text_03,
            },
            '&.win-status': {
              color: theme.palette.typographyText.text_04,
            },
            '&.cashed-out-status': {
              color: theme.palette.typographyText.text_04,
            },
            '&.loss-status': {
              color: theme.palette.typographyText.text_05,
            },
            '&.refunded-status': {
              color: theme.palette.typographyText.text_06,
            },
            '&.cancelled-status': {
              color: theme.palette.typographyText.text_07,
            },
            '&.open-status': {
              color: theme.palette.typographyText.textMain,
            },
          },
        },
      },
      '& .MuiCardContent-root': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.625),
        padding: theme.spacing(0, 1),
        '& .bets-details-wrap': {
          height: theme.spacing(7),
          width: '100%',
          backgroundColor: theme.palette.solidColor.solidColor_12,
          borderRadius: theme.spacing(0.438),
          padding: theme.spacing(0.5, 0.625, 1),
          '&.combo-bet': {
            ' &::-webkit-scrollbar-thumb': {
              backgroundColor: theme.palette.button.main,
            },
            overflowY: 'scroll',
            '& .bet-list-item': {
              borderBottom: '1px solid #000',
            },
          },
          '& .bets-details-header': {
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'center',
            gap: theme.spacing(0.25),
            marginBottom: theme.spacing(0.5),
            '& .icon-box': {
              width: theme.spacing(0.75),
              height: theme.spacing(0.75),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              '& svg': {
                width: '100%',
                height: '100%',
                fill: theme.palette.typographyText.textLight,
              },
            },
            '& .heading-name': {
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.75),
              fontWeight: '400',
              lineHeight: theme.spacing(0.875),
            },
          },
          '& .bets-details-grid': {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: theme.spacing(0.5),
            '& .team-name-box': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              overflow: 'hidden',
              '& .team-name': {
                color: theme.palette.typographyText.textLight,
                fontSize: theme.spacing(0.75),
                fontWeight: '400',
                lineHeight: theme.spacing(0.875),
                textTransform: 'uppercase',
                textAlign: 'center',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              },
            },
            '& .score-wrap': {
              '& .score-box': {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: theme.spacing(0.5),
                marginBottom: theme.spacing(0.5),
                '& .score-text': {
                  color: theme.palette.typographyText.textMain,
                  fontSize: theme.spacing(1.5),
                  fontWeight: '700',
                  lineHeight: theme.spacing(1.5),
                  textAlign: 'center',
                },
              },
              '& .stage-text': {
                color: theme.palette.typographyText.textMain,
                fontSize: theme.spacing(0.75),
                fontWeight: '400',
                lineHeight: theme.spacing(0.75),
                textTransform: 'uppercase',
                textAlign: 'center',
              },
            },
          },
          '& .MuiList-root.bets-details-list': {
            width: '100%',
            padding: theme.spacing(0),
            '& .MuiListItem-root': {
              padding: theme.spacing(0),
              '& .MuiListItemText-root': {
                paddingBottom: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: theme.spacing(1),
                marginTop: theme.spacing(0.313),
                marginBottom: theme.spacing(0.313),
                '& .MuiTypography-body1': {
                  color: theme.palette.typographyText.textLight,
                  fontSize: theme.spacing(0.75),
                  fontWeight: '400',
                  lineHeight: theme.spacing(0.875),
                  '& span': {
                    color: theme.palette.typographyText.textMain,
                    display: 'inline-block',
                    marginLeft: theme.spacing(0.25),
                  },
                  '& .bet-id': {
                    cursor: 'pointer',
                    fill: theme.palette.typographyText.textLight,
                    transition: '300ms all',
                    '&:hover': {
                      color: theme.palette.typographyText.textActive,
                      fill: theme.palette.typographyText.textActive,
                    },
                    '& svg': {
                      width: theme.spacing(0.775),
                      height: theme.spacing(0.575),
                    },
                  },
                },
                '& .MuiTypography-body2': {
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: theme.spacing(0.25),
                  '& .icon-box': {
                    width: theme.spacing(0.625),
                    height: theme.spacing(0.625),
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    '& svg': {
                      width: '100%',
                      height: '100%',
                      '&.live-status': {
                        fill: theme.palette.typographyText.text_03,
                      },
                      '&.win-status': {
                        fill: theme.palette.typographyText.text_04,
                      },
                      '&.cashed-out-status': {
                        fill: theme.palette.typographyText.text_04,
                      },
                      '&.loss-status': {
                        fill: theme.palette.typographyText.text_05,
                      },
                      '&.refunded-status': {
                        fill: theme.palette.typographyText.text_06,
                      },
                      '&.cancelled-status': {
                        fill: theme.palette.typographyText.text_07,
                      },
                      '&.open-status': {
                        fill: theme.palette.typographyText.textMain,
                      },
                    },
                  },
                  '& .status-text': {
                    fontSize: theme.spacing(0.75),
                    fontWeight: '400',
                    lineHeight: theme.spacing(0.875),
                    textTransform: 'uppercase',
                    textAlign: 'right',
                    '&.live-status': {
                      color: theme.palette.typographyText.text_03,
                    },
                    '&.win-status': {
                      color: theme.palette.typographyText.text_04,
                    },
                    '&.cashed-out-status': {
                      color: theme.palette.typographyText.text_04,
                    },
                    '&.loss-status': {
                      color: theme.palette.typographyText.text_05,
                    },
                    '&.refunded-status': {
                      color: theme.palette.typographyText.text_06,
                    },
                    '&.cancelled-status': {
                      color: theme.palette.typographyText.text_07,
                    },
                    '&.open-status': {
                      color: theme.palette.typographyText.textMain,
                    },
                  },
                },
              },
            },
          },
        },
        '& .MuiList-root': {
          width: '100%',
          padding: theme.spacing(0),
          '& .MuiListItem-root': {
            padding: theme.spacing(0),
            '& .MuiListItemText-root': {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: theme.spacing(1),
              marginTop: theme.spacing(0.313),
              marginBottom: theme.spacing(0.313),
              '& .MuiTypography-root': {
                color: theme.palette.typographyText.textMain,
                fontSize: theme.spacing(0.875),
                fontWeight: '400',
                lineHeight: theme.spacing(1.125),
              },
            },
          },
        },
        '& .cashout-btn': {
          width: '100%',
          minHeight: theme.spacing(1.75),
          fontSize: theme.spacing(0.875),
          fontWeight: '500',
          lineHeight: theme.spacing(1.125),
          padding: theme.spacing(0.5, 1),
          '& .MuiCircularProgress-root ': {
            width: `${ theme.spacing(1.125) } !important`,
            height: `${ theme.spacing(1.125) } !important`,
            '& svg': {
              color: theme.palette.lightShade.main,
              width: theme.spacing(1.125),
              height: theme.spacing(1.125),
            },
          },
        },
      },
      '& .MuiCardActions-root': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-end',
        padding: theme.spacing(0.625, 1, 0.75),
        marginTop: 'auto',
        '& .copy-btn': {
          color: theme.palette.typographyText.textLight,
          fill: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.75),
          fontWeight: '400',
          lineHeight: theme.spacing(0.875),
          padding: theme.spacing(0),
          '& .MuiButton-endIcon': {
            width: theme.spacing(0.875),
            height: theme.spacing(0.875),
            '& svg': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
              transition: '300ms all',
            },
          },
          '&:hover': {
            color: theme.palette.typographyText.textActive,
            fill: theme.palette.typographyText.textActive,
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    maxWidth: '100%',
  },
}));

const MyBetsNavbarWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(1.25),
  '& .navbar-wrap': {
    backgroundColor: theme.palette.solidColor.light,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    padding: theme.spacing(0.5),
  },
  '& .MuiTabs-root': {
    width: 'fit-content',
    background: theme.palette.solidColor.solidColor_03,
    borderRadius: theme.spacing(2.5),
    minHeight: theme.spacing(2.5),
    padding: theme.spacing(0.25),
    '& .MuiTabScrollButton-root': {
      width: theme.spacing(2),
      height: theme.spacing(2),
      backgroundColor: theme.palette.button.dark,
      borderRadius: '50%',
      color: theme.palette.button.contrastTextActive,
      '&.MuiTabScrollButton-horizontal': {
        '&:first-of-type': {
          marginRight: theme.spacing(0.5),
        },
        '&:last-of-type': {
          marginLeft: theme.spacing(0.5),
        },
      },
      '&.MuiTabScrollButton-vertical': {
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
    '& .MuiTabs-scroller': {
      height: theme.spacing(2),
    },
    '& .MuiTabs-flexContainer': {
      gap: theme.spacing(0.5),
      '& .MuiTab-root': {
        minWidth: 'unset',
        height: theme.spacing(2),
        minHeight: 'unset',
        borderRadius: theme.spacing(2),
        color: theme.palette.button.contrastTextMain,
        fontSize: theme.spacing(0.75),
        fontWeight: '700',
        lineHeight: theme.spacing(0.875),
        letterSpacing: theme.spacing(0.063),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        zIndex: '1',
        padding: theme.spacing(0.25, 0.5),
        transition: '300ms all',
        '&:hover': {
          '& svg': {
            fill: theme.palette.typographyText.textActive,
          },
        },
        '&.Mui-selected': {
          '& svg': {
            fill: theme.palette.typographyText.textMain,
          },
        },
        '& .MuiTouchRipple-root': {
          display: 'none',
        },
      },
    },
    '& .MuiTabs-indicator': {
      height: theme.spacing(2),
      backgroundColor: theme.palette.button.main,
      borderRadius: theme.spacing(2),
      zIndex: '0',
    },
  },
  '& .bets-filter-wrap': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    '& .bets-format-dropdown-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.75),
      '& .label-text': {
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.625),
        fontWeight: '700',
        lineHeight: theme.spacing(0.813),
        letterSpacing: theme.spacing(0.063),
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        textAlign: 'right',
      },
      '& .odds-format-btn': {
        // width: 'auto',
        width: 'max-content',
        height: theme.spacing(2.5),
        backgroundColor: theme.palette.solidColor.solidColor_03,
        borderRadius: theme.spacing(2.5),
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(0.875),
        lineHeight: theme.spacing(1),
        textTransform: 'capitalize',
        display: 'flex',
        alignItems: 'baseline',
        padding: theme.spacing(0.875, 0.75),
        '& .MuiButton-endIcon': {
          margin: theme.spacing(0, 0, 0, 0.875),
          '& svg': {
            width: theme.spacing(0.625),
            height: theme.spacing(0.625),
            fill: theme.palette.typographyText.textMain,
          },
          '&:active': {
            transform: 'scale(0.95)',
          },
        },
      },
    },
  },
}));

const CashoutModalWrapper = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  '& .cashout-heading': {
    marginBottom: theme.spacing(2),
  },
  '& .cashout-amount': {
    margin: theme.spacing(0.625),
  },
  '& .cashout-modal-btn': {
    margin: '10px 10px 0px 10px',
    lineHeight: theme.spacing(1),
  },
}));

export { MyBetsWrapper, MyBetsNavbarWrapper, CashoutModalWrapper };
