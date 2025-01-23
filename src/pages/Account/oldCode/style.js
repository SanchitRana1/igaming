import { Box, styled } from '@mui/material';

const MyAccountWrapper = styled(Box)(({ theme }) => ({
  '& .basic-details-wrap': {
    marginBottom: theme.spacing(3.438),
    '& .basic-details-box': {
      display: 'flex',
      gap: theme.spacing(2),
      '& .upload-file-wrap': {
        width: theme.spacing(11.25),
        height: theme.spacing(11.25),
        '& .upload-file-label': {
          '& .upload-img': {
            objectFit: 'cover',
          },
          '& .overlay-text': {
            width: '100%',
            fontStyle: 'italic',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            textAlign: 'center',
            overflow: 'hidden',
            padding: theme.spacing(0, 0.5),
            transform: `translate(-50%, ${ theme.spacing(-2.5) })`,
          },
        },
      },
      '& .text-box': {
        overflow: 'hidden',
        '& .user-name': {
          width: '100%',
          fontFamily: 'Aeonik-Light',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(4),
          lineHeight: theme.spacing(4.563),
          letterSpacing: theme.spacing(0.188),
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          marginBottom: theme.spacing(1.5),
        },
        '& .balance-rewards-wrap': {
          display: 'flex',
          gap: theme.spacing(1),
          // margin: theme.spacing(-1),
          '& .balance-rewards-box': {
            padding: theme.spacing(1),
            '& .title-text': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.75),
              fontWeight: '600',
              lineHeight: theme.spacing(0.784),
              letterSpacing: theme.spacing(0.063),
            },
            '& .text': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(1.5),
              lineHeight: theme.spacing(2.563),
              letterSpacing: theme.spacing(0.125),
              margin: theme.spacing(0.5, 0, 0),
              '& span': {
                width: theme.spacing(10),
              },
            },
            '& .text-btn': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.text_01,
              fontSize: theme.spacing(0.75),
              lineHeight: theme.spacing(0.784),
              letterSpacing: theme.spacing(0.063),
              textTransform: 'capitalize',
              cursor: 'pointer',
              transition: '300ms all',
              '&:hover': {
                color: theme.palette.typographyText.textActive,
              },
            },
          },
        },
      },
    },
  },
  '& .MuiTabs-root.my-account-navigation': {
    minHeight: 'unset',
    marginBottom: theme.spacing(2),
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
    '& .MuiTabs-scroller': {
      borderBottom: `1px solid ${ theme.palette.border.border_03 }`,
    },
    '& .MuiTab-root': {
      minWidth: 'unset',
      minHeight: 'unset',
      fontFamily: 'Aeonik-Bold',
      color: theme.palette.typographyText.text_02,
      fontSize: theme.spacing(0.875),
      lineHeight: theme.spacing(1),
      letterSpacing: theme.spacing(0.063),
      textTransform: 'capitalize',
      padding: theme.spacing(1.25, 2),
      '&.Mui-selected': {
        color: theme.palette.typographyText.textMain,
      },
    },
    '& .MuiTabs-indicator': {
      height: '1px',
      backgroundColor: theme.palette.solidColor.white,
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .basic-details-wrap': {
      marginBottom: theme.spacing(2.5),
      '& .basic-details-box': {
        gap: theme.spacing(1.5),
        '& .upload-file-wrap': {
          width: theme.spacing(8.75),
          height: theme.spacing(8.75),
        },
        '& .text-box': {
          '& .user-name': {
            fontSize: theme.spacing(3),
            lineHeight: theme.spacing(3.563),
            letterSpacing: theme.spacing(0.125),
            marginBottom: theme.spacing(1),
          },
          '& .balance-rewards-wrap': {
            margin: theme.spacing(-0.75),
            '& .balance-rewards-box': {
              padding: theme.spacing(0.75),
              '& .text': {
                fontSize: theme.spacing(1.875),
                lineHeight: theme.spacing(2.125),
                letterSpacing: theme.spacing(0.063),
              },
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .basic-details-wrap': {
      marginBottom: theme.spacing(1.5),
      '& .basic-details-box': {
        gap: theme.spacing(1),
        '& .upload-file-wrap': {
          width: theme.spacing(6.75),
          height: theme.spacing(6.75),
        },
        '& .text-box': {
          '& .user-name': {
            fontSize: theme.spacing(2),
            lineHeight: theme.spacing(2.563),
            letterSpacing: theme.spacing(0.063),
            marginBottom: theme.spacing(0.75),
          },
          '& .balance-rewards-wrap': {
            margin: theme.spacing(0),
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            '& .balance-rewards-box': {
              padding: theme.spacing(0.5),
              overflow: 'auto',
              '& .text': {
                fontSize: theme.spacing(1.25),
                lineHeight: theme.spacing(1.5),
              },
            },
          },
        },
      },
    },
    '& .MuiTabs-root.my-account-navigation': {
      '& .MuiTab-root': {
        padding: theme.spacing(0.75, 1),
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .basic-details-wrap': {
      '& .basic-details-box': {
        alignItems: 'center',
        flexDirection: 'column',
        '& .upload-file-wrap': {
          width: theme.spacing(6.75),
          height: theme.spacing(6.75),
        },
        '& .text-box': {
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'column',
          '& .user-name': {
            fontSize: theme.spacing(1.5),
            lineHeight: theme.spacing(2),
            textAlign: 'center',
          },
          '& .balance-rewards-wrap': {
            '& .balance-rewards-box': {
              '& .text': {
                fontSize: theme.spacing(1.125),
                lineHeight: theme.spacing(1.25),
              },
            },
          },
        },
      },
    },
  },
}));

const ProfileWrapper = styled(Box)(({ theme }) => ({
  '& .content-wrapper': {
    display: 'flex',
    gap: theme.spacing(4.25),
  },
  '& .MuiTabs-root': {
    width: '100%',
    maxWidth: theme.spacing(17),
    height: '100%',
    maxHeight: `calc(100dvh - ${ theme.spacing(6.375) })`,
    margin: theme.spacing(-0.5, 0),
    position: 'sticky',
    top: theme.spacing(6.375),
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
      gap: theme.spacing(0.313),
    },
    '& .MuiTab-root': {
      minHeight: 'unset',
      backgroundColor: theme.palette.solidColor.solidColor_03,
      borderRadius: theme.spacing(0.313),
      fontFamily: 'Aeonik-Bold',
      color: theme.palette.typographyText.text_02,
      fontSize: theme.spacing(0.875),
      lineHeight: theme.spacing(1.125),
      letterSpacing: theme.spacing(0.063),
      textTransform: 'capitalize',
      justifyContent: 'flex-start',
      alignItems: 'flex-end',
      padding: theme.spacing(0.75, 1),
      '& svg': {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
        fill: theme.palette.typographyText.text_02,
      },
      '&.Mui-selected': {
        backgroundColor: theme.palette.solidColor.solidColor_04,
        color: theme.palette.typographyText.textMain,
        '& svg': {
          fill: theme.palette.typographyText.textMain,
        },
      },
    },
    '& .MuiTabs-indicator': {
      display: 'none',
    },
  },
  '& .tabs-menu-btn': {
    minHeight: 'unset',
    backgroundColor: theme.palette.solidColor.solidColor_04,
    borderRadius: theme.spacing(0.313),
    fontFamily: 'Aeonik-Bold',
    color: theme.palette.typographyText.textMain,
    fill: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(0.875),
    lineHeight: theme.spacing(1.125),
    letterSpacing: theme.spacing(0.063),
    textTransform: 'capitalize',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    padding: theme.spacing(0.75, 1),
    '& .MuiButton-endIcon': {
      width: theme.spacing(0.75),
      height: theme.spacing(0.75),
      margin: theme.spacing(0, 0, 0.25, 0.75),
    },
    '& .MuiBox-root': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      '& svg': {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
        marginRight: theme.spacing(1),
      },
    },
  },
  '& .MuiAccordion-root': {
    backgroundColor: theme.palette.solidColor.transparent,
    backgroundImage: 'none',
    borderRadius: theme.spacing(0),
    boxShadow: theme.customShadows[ 0 ],
    '&::before': {
      display: 'none',
    },
    '&.Mui-expanded': {
      margin: theme.spacing(0),
    },
    '&.Mui-disabled': {
      backgroundColor: theme.palette.solidColor.transparent,
    },
    '& .MuiAccordionSummary-root': {
      minHeight: 'unset',
      padding: theme.spacing(1.875, 0),
      '&.Mui-expanded': {
        minHeight: 'unset',
      },
      '& .MuiAccordionSummary-content': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        margin: theme.spacing(0),
        '&.Mui-expanded': {
          margin: theme.spacing(0),
        },
        '& .text-box': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.75),
          '& .MuiTypography-subtitle1': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.875),
            letterSpacing: theme.spacing(0.063),
            textTransform: 'uppercase',
            display: 'flex',
            gap: theme.spacing(1.25),
          },
          '& .MuiTypography-subtitle2': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(1),
            lineHeight: theme.spacing(1.25),
            letterSpacing: theme.spacing(0.125),
            textTransform: 'uppercase',
          },
          '& .MuiChip-root.status-chip': {
            height: 'unset',
            backgroundColor: theme.palette.solidColor.transparent,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.375),
            padding: theme.spacing(0),
            '& svg': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
              margin: theme.spacing(0),
            },
            '& .MuiChip-label': {
              fontFamily: 'Aeonik-Bold',
              fontSize: theme.spacing(0.75),
              letterSpacing: theme.spacing(0.031),
              textTransform: 'capitalize',
              padding: theme.spacing(0),
            },
            '&.status-completed': {
              color: theme.palette.success.light,
              '& svg': {
                fill: theme.palette.success.light,
              },
            },
            '&.status-progress': {
              color: theme.palette.warning.light,
              '& svg': {
                fill: theme.palette.warning.light,
              },
            },
            '&.status-not-started': {
              color: theme.palette.danger.light,
              '& svg': {
                fill: theme.palette.danger.light,
              },
            },
          },
        },
      },
      '& .MuiAccordionSummary-expandIconWrapper': {
        '& svg': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          fill: theme.palette.typographyText.textMain,
        },
        '&.Mui-expanded': {
          transform: 'rotate(90deg)',
        },
      },
    },
    '& .MuiAccordionDetails-root': {
      padding: theme.spacing(0),
    },
  },
  '& .tab-panel-wrap': {
    width: '100%',
    '& .tab-panel-box': {
      width: '100%',
      maxWidth: theme.spacing(42),
      '&.fullwidth': {
        maxWidth: '100%',
      },
    },
  },
  '& .heading-box': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(2),
    '& .heading-text': {
      fontFamily: 'Aeonik-Bold',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(2),
      lineHeight: theme.spacing(2.25),
      textTransform: 'capitalize',
    },
    '& .step-counter-text': {
      fontFamily: 'Aeonik-Bold',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(1),
      lineHeight: theme.spacing(1.063),
      textTransform: 'uppercase',
      textAlign: 'right',
      marginLeft: 'auto',
    },
  },
  '& .text-wrap': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'baseline',
    gap: theme.spacing(1),
    margin: theme.spacing(-1),
    '& .text-box': {
      padding: theme.spacing(1),
      '& .text-1': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.875),
        lineHeight: theme.spacing(1),
        letterSpacing: theme.spacing(0.031),
        textTransform: 'capitalize',
        marginBottom: theme.spacing(0.125),
      },
      '& .text-2': {
        fontFamily: 'Aeonik-Bold',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(2),
        lineHeight: theme.spacing(2.25),
        letterSpacing: theme.spacing(0.063),
        textTransform: 'capitalize',
      },
    },
  },
  '& .footer-text': {
    fontFamily: 'Aeonik-Regular',
    color: theme.palette.typographyText.textLight,
    fontSize: theme.spacing(1.125),
    lineHeight: theme.spacing(1.25),
    textTransform: 'capitalize',
    textAlign: 'center',
    marginTop: theme.spacing(2),
    '& .MuiTypography-root': {
      color: theme.palette.typographyText.textMain,
      display: 'inline-block',
    },
  },

  '& .MuiList-root': {
    margin: theme.spacing(0),
    '& .MuiListItem-root': {
      padding: theme.spacing(1, 10, 1, 1),
      gap: theme.spacing(1.25),
      '& .MuiListItemIcon-root': {
        width: theme.spacing(1.5),
        minWidth: 'unset',
        height: theme.spacing(1.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        '& svg': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          fill: theme.palette.typographyText.textMain,
        },
        '& img': {
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
        },
      },
      '& .MuiListItemText-root': {
        '& .MuiTypography-root': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.938),
          lineHeight: theme.spacing(1.063),
          letterSpacing: theme.spacing(0.031),
        },
      },
      '& .MuiListItemSecondaryAction-root': {
        '& .MuiButtonBase-root': {
          minWidth: theme.spacing(8.375),
          '&:active': {
            transform: 'scale(0.95)',
          },
        },
        '& .MuiFormControlLabel-root': {
          marginLeft: theme.spacing(0),
          marginRight: theme.spacing(-1),
          '& .MuiCheckbox-root': {
            minWidth: 'unset',
            '&:active': {
              transform: 'scale(1)',
            },
          },
        },
      },
      '&.disconnected': {
        '& .MuiListItemIcon-root': {
          '& svg': {
            fill: theme.palette.typographyText.textLight,
          },
        },
        '& .MuiListItemText-root': {
          '& .MuiTypography-root': {
            color: theme.palette.typographyText.textLight,
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .content-wrapper': {
      flexDirection: 'column',
      gap: theme.spacing(2),
    },
    '& .MuiTabs-root': {
      maxHeight: `calc(100dvh - ${ theme.spacing(6.875) })`,
      top: theme.spacing(6.875),
    },
    '& .tab-panel-wrap': {
      width: '100%',
      '& .tab-panel-box': {
        marginLeft: 'auto',
        marginRight: 'auto',
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .heading-box': {
      flexDirection: 'column',
    },
    '& .MuiList-root': {
      '& .MuiListItem-root': {
        padding: theme.spacing(1),
        gap: theme.spacing(0.75),
        '& .MuiListItemText-root': {
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.938),
            lineHeight: theme.spacing(1.063),
            letterSpacing: theme.spacing(0.031),
          },
        },
        '& .MuiListItemSecondaryAction-root': {
          position: 'static',
          transform: 'none',
          '& .MuiButtonBase-root': {
            minWidth: theme.spacing(8.375),
            '&:active': {
              transform: 'scale(0.95)',
            },
          },
        },
        '&.disconnected': {
          '& .MuiListItemIcon-root': {
            '& svg': {
              fill: theme.palette.typographyText.textLight,
            },
          },
          '& .MuiListItemText-root': {
            '& .MuiTypography-root': {
              color: theme.palette.typographyText.textLight,
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .tabs-menu-btn': {
      width: '100%',
      '& .MuiButton-endIcon': {
        marginLeft: 'auto',
      },
    },
  },
}));

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export { MyAccountWrapper, ProfileWrapper, VisuallyHiddenInput };
