import { Box, styled } from '@mui/material';

const SportsbookNavbarWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(1.25),
  '& .navbar-wrap': {
    backgroundColor: theme.palette.solidColor.light,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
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
  '& .odds-filter-wrap': {
    width: '90%',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    '& .refresh-btn': {
      margin: theme.spacing(0, -0.25),
      transition: '300ms all',
      '& svg': {
        width: theme.spacing(1),
        height: theme.spacing(1),
        fill: theme.palette.typographyText.textLight,
        transition: '300ms all',
      },
      '&:hover svg': {
        fill: theme.palette.typographyText.textActive,
      },
    },
    '& .MuiDivider-root': {
      borderColor: theme.palette.border.border_07,
      marginTop: theme.spacing(0.25),
      marginBottom: theme.spacing(0.25),
    },
  },
  '& .search-field-box': {
    // width: '100%',
    minWidth: theme.spacing(12.625),
    width: '20%',
    [ theme.breakpoints.down('md') ]: {
      width: '100%',
    },
    transition: 'width 0.5s ease',
    '&.selected': {
      [ theme.breakpoints.down('md') ]: {
        width: '100%',
      },
      width: '80%',
    },
    '& .MuiFormControl-root': {
      '& .MuiInputBase-root': {
        fontFamily: 'Aeonik-Bold',
        backgroundColor: theme.palette.formInput.dark,
        borderRadius: theme.spacing(0.25),
        paddingLeft: theme.spacing(0.75),
        '& .MuiInputBase-input': {
          height: theme.spacing(1.25),
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(1),
          padding: theme.spacing(0.625, 1, 0.625, 0.5),
          '&::placeholder': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.formInput.contrastPlaceholder,
            fontSize: theme.spacing(0.875),
            fontWeight: '500',
            lineHeight: theme.spacing(1),
            opacity: '1',
          },
          '&:-webkit-autofill': {
            backgroundColor: `${ theme.palette.formInput.transparent } !important`,
            boxShadow: theme.customShadows[ 1 ],
          },
        },
        '& .MuiOutlinedInput-notchedOutline': {
          borderWidth: '1px',
          borderColor: theme.palette.formInput.borderMain,
          inset: theme.spacing(0),
          '& legend': {
            display: 'none',
          },
        },
        '&:hover': {
          backgroundColor: theme.palette.formInput.dark,
        },
        '&.Mui-focused': {
          backgroundColor: theme.palette.formInput.dark,
          '& .MuiInputBase-input': {
            '&::placeholder': {
              color: theme.palette.formInput.contrastTextMain,
              opacity: '1',
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.formInput.borderDark,
          },
        },
        '&.Mui-error': {
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.danger.main,
          },
        },
      },
      '& .MuiInputAdornment-root': {
        '& svg': {
          width: theme.spacing(1),
          height: theme.spacing(1),
          fill: theme.palette.formInput.contrastTextMain,
        },
      },
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: '1px',
        borderColor: theme.palette.formInput.borderMain,
        inset: theme.spacing(0),
        '& legend': {
          display: 'none',
        },
      },
      '&:hover': {
        backgroundColor: theme.palette.formInput.main,
      },
      '&.Mui-focused': {
        backgroundColor: theme.palette.formInput.dark,
        '& .MuiInputBase-input': {
          '&::placeholder': {
            color: theme.palette.formInput.contrastTextMain,
            opacity: '1',
          },
        },
        '& .MuiInputAdornment-root': {
          '& .MuiButtonBase-root': {
            '& svg': {
              fill: theme.palette.formInput.contrastTextMain,
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
          },
        },
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.formInput.borderDark,
        },
      },
      '&.Mui-error': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.danger.main,
        },
      },
    },
  },
  '& .odds-format-dropdown-box': {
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
      width: theme.spacing(4.125),
      height: theme.spacing(2.5),
      backgroundColor: theme.palette.solidColor.solidColor_03,
      borderRadius: theme.spacing(2.5),
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.textMain,
      fontSize: theme.spacing(0.875),
      lineHeight: theme.spacing(1),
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
  [ theme.breakpoints.down('md') ]: {
    // '& .navbar-wrap': {
    //   flexDirection: 'column',
    // },
    '& .MuiTabs-root': {
      width: '100%',
    },
    '& .odds-filter-wrap': {
      width: '100%',
    },
    '& .search-field-box': {
      minWidth: 'unset',
      marginRight: 'auto',
      '& + .MuiDivider-root': {
        display: 'none',
      },
    },
    '& .odds-format-dropdown-box': {
      '& .label-text': {
        display: 'none',
      },
    },
  },
}));

export default SportsbookNavbarWrapper;
