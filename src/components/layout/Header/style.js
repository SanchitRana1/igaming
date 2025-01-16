import { AppBar, Box, Menu, styled } from '@mui/material';

const HeaderWrapper = styled(AppBar)(({ theme }) => ({
  background: theme.palette.solidColor.transparent,
  boxShadow: theme.textShadows[ 0 ],
  '&.scroll-top': {
    background: theme.palette.solidColor.dark,
  },
  '& .MuiToolbar-root': {
    height: theme.spacing(4.75),
    minHeight: theme.spacing(4.75),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    position: 'relative',
    '& .brand-logo-box': {
      height: theme.spacing(2),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: theme.spacing(2),
      '& img': {
        width: '100%',
        minWidth: theme.spacing(3.625),
        maxWidth: theme.spacing(5.5),
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'left center',
      },
    },
    '& .nav-link-box': {
      '& .nav-link-item': {
        fontFamily: 'Aeonik-Bold',
        color: theme.palette.typographyText.textLight,
        fontSize: theme.spacing(0.875),
        fontWeight: '700',
        lineHeight: theme.spacing(1.05),
        letterSpacing: theme.spacing(0.031),
        textTransform: 'uppercase',
        textDecoration: 'none',
        padding: theme.spacing(0.25, 1.063),
        transition: '300ms all',
        '&:hover': {
          color: theme.palette.typographyText.textMain,
        },
        '&.active': {
          color: theme.palette.typographyText.textActive,
        },
      },
    },
    '& .header-auth-btn-box': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(1),
      marginLeft: 'auto',
      '& .btn-box': {
        '& .btn-grp': {
          '& .MuiButtonBase-root': {
            whiteSpace: 'nowrap',
          },
        },
      },
    },
    '& .MuiButtonBase-root': {
      fontFamily: 'Aeonik-Bold',
      textTransform: 'uppercase',
      '& .MuiTypography-root': {
        fontFamily: 'Aeonik-Bold',
      },
    },
    '& .user-nav-header-wrap': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(1.25),
      '& .btn-box': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: theme.spacing(1.25),
        '& .btn-grp': {
          '& .MuiButtonBase-root': {
            whiteSpace: 'nowrap',
          },
        },
        '& .MuiButtonBase-root.star-btn': {
          backgroundColor: theme.palette.warning.main,
          borderColor: theme.palette.warning.main,
          padding: theme.spacing(0.625, 1.5),
          '& svg': {
            fill: theme.palette.button.contrastTextMain,
          },
          '&:hover': {
            backgroundColor: theme.palette.button.active,
            border: `1px solid ${ theme.palette.button.borderActive }`,
            color: theme.palette.button.contrastTextActive,
            '& svg': {
              fill: theme.palette.button.contrastTextActive,
            },
          },
        },
      },
    },
  },
  '& .mobile-nav-link-box': {
    '& .MuiTabs-root': {
      minHeight: 'unset',
      '& .MuiTabs-flexContainer': {
        borderBottom: `1px solid ${ theme.palette.button.borderDark }`,
        // paddingLeft: theme.spacing(2),
        // paddingRight: theme.spacing(2),
        '& .MuiTab-root, & .nav-link-item': {
          height: theme.spacing(2.875),
          minHeight: 'unset',
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.875),
          fontWeight: '700',
          lineHeight: theme.spacing(1.05),
          letterSpacing: theme.spacing(0.031),
          textTransform: 'uppercase',
          textDecoration: 'none',
          padding: theme.spacing(0.25, 1.063),
          transition: '300ms all',
          '&:hover': {
            color: theme.palette.typographyText.textMain,
          },
          '&.active': {
            color: theme.palette.typographyText.textActive,
          },
        },
      },
      '& .MuiTabs-indicator': {
        height: '1px',
        backgroundColor: theme.palette.typographyText.textActive,
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .MuiToolbar-root': {
      height: theme.spacing(3),
      minHeight: theme.spacing(3),
      '& .header-auth-btn-box': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginRight: theme.spacing(1),
        '& .btn-grp': {
          '& .MuiButtonBase-root': {
            minHeight: theme.spacing(2),
            padding: theme.spacing(0.438, 1.25),
            '& .MuiTypography-root': {
              fontSize: theme.spacing(0.75),
              textTransform: 'uppercase',
            },
            '&:last-child': {
              padding: theme.spacing(0.688, 1.25),
              marginLeft: theme.spacing(-0.25),
            },
          },
        },
      },
      '& .user-nav-header-wrap': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginRight: theme.spacing(1),
        '& .btn-box': {
          '& .btn-grp': {
            '& .MuiButtonBase-root': {
              minHeight: theme.spacing(2),
              padding: theme.spacing(0.438, 1.25),
              '& .MuiTypography-root': {
                fontSize: theme.spacing(0.75),
                textTransform: 'uppercase',
              },
              '&:last-child': {
                padding: theme.spacing(0.688, 1.25),
                marginLeft: theme.spacing(-0.25),
              },
            },
          },
          '& .MuiButtonBase-root.star-btn': {
            display: 'none',
          },
        },
        '& .profile-menu-dropdown-box': {
          display: 'none',
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .MuiToolbar-root': {
      paddingLeft: theme.spacing(1),
      paddingRight: theme.spacing(1),
    },
    '& .mobile-nav-link-box': {
      '& .MuiTabs-root': {
        '& .MuiTabs-flexContainer': {
          // paddingLeft: theme.spacing(1),
          // paddingRight: theme.spacing(1),
        },
      },
    },
  },
  [ theme.breakpoints.down('sd') ]: {
    '& .MuiToolbar-root': {
      '& .user-nav-header-wrap': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginRight: theme.spacing(1),
        '& .btn-box': {
          '& .btn-grp': {
            display: 'none',
          },
        },
      },
    },
  },
}));

const UserNavHeaderWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginLeft: 'auto',
  '& .active-currency-wrapper': {
    '& svg': {
      width: 'auto',
      height: 'auto',
      marginRight: theme.spacing(0.5),
    },
  },
  '& .profile-menu-dropdown-box': {
    '& .profile-menu-btn': {
      width: theme.spacing(18.313),
      height: theme.spacing(4.75),
      backgroundColor: theme.palette.solidColor.solidColor_02,
      borderRadius: theme.spacing(0),
      justifyContent: 'flex-start',
      overflow: 'hidden',
      padding: theme.spacing(1, 2),
      marginRight: theme.spacing(-4.5),
      transform: 'skewX(-24deg)',
      '& .MuiButton-startIcon': {
        margin: theme.spacing(0, 0.875, 0, 0),
        transform: 'skewX(24deg)',
        '& .MuiAvatar-root': {
          width: theme.spacing(2.5),
          height: theme.spacing(2.5),
        },
      },
      '& .MuiButton-endIcon': {
        margin: theme.spacing(0, 0, 0, 0.875),
        transform: 'skewX(24deg)',
        '& svg': {
          width: theme.spacing(0.625),
          height: theme.spacing(0.625),
          fill: theme.palette.typographyText.textMain,
        },
      },
      '& .text-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.188),
        transform: 'skewX(24deg)',
        '& .user-name': {
          width: theme.spacing(7.5),
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(0.9),
          letterSpacing: theme.spacing(0.031),
          textTransform: 'uppercase',
          textAlign: 'left',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
        '& .subtitle-text': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.success.main,
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(0.9),
          textAlign: 'left',
        },
      },
      '& .profile-picture': {
        width: theme.spacing(2.5),
        height: theme.spacing(2.5),
        borderRadius: theme.spacing(1.2),
      },
    },
  },
}));

const SearchFieldWrapper = styled(Box)(({ theme }) => ({
  '& .search-field-box': {
    width: '100%',
    maxWidth: theme.spacing(15.438),
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    '& .MuiFormControl-root': {
      '& .MuiInputBase-root': {
        fontFamily: 'Aeonik-Bold',
        backgroundColor: theme.palette.formInput.main,
        borderRadius: theme.spacing(0.25),
        paddingLeft: theme.spacing(0.75),
        '& .MuiInputBase-input': {
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(1),
          padding: theme.spacing(0.75, 1, 0.75, 0.5),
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
  [ theme.breakpoints.down('xl') ]: {
    margin: 'auto',
    '& .search-field-box': {
      position: 'static',
      transform: 'none',
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .search-field-box': {
      position: 'static',
      transform: 'none',
    },
  },
}));

const WalletDropdownWrapper = styled(Menu)(({ theme }) => ({
  top: theme.spacing(0.7),
  '& .MuiPaper-root': {
    maxWidth: 'unset',
    '& .search-wrapper': {
      padding: `${ theme.spacing(0) } !important`,
      marginBottom: theme.spacing(0.5),
      '& .MuiTextField-root': {
        width: '100%',
      },
    },
    '& .MuiFormControl-root': {
      '& svg': {
        width: theme.spacing(1),
        height: theme.spacing(1),
        fill: theme.palette.formInput.contrastPlaceholder,
      },
      '& .MuiInputBase-input': {
        padding: theme.spacing(0.9, 1, 0.6, 1),
        '&::placeholder': {
          color: theme.palette.formInput.contrastPlaceholder,
          opacity: '1',
        },
      },
    },
    '& .MuiMenuItem-root': {
      '& .currency-wrapper': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        '& .currency-detail': {
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          marginRight: theme.spacing(0.625),
          '& svg': {
            marginRight: theme.spacing(0.625),
          },
        },
        '& .currency-amount': {
          fontWeight: '600',
          marginLeft: theme.spacing(0.625),
        },
      },
    },
    '& .fiat-radio-wrapper': {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      width: '100%',
      justifyContent: 'space-between',
      padding: theme.spacing(0.375, 0.75),
      '& .MuiFormControlLabel-root': {
        justifyContent: 'end',
        padding: theme.spacing(0),
        margin: theme.spacing(0),
        position: 'relative',
        left: theme.spacing(0.75),
      },
    },
  },
}));

const FundWrapper = styled(Box)(({ theme }) => ({
  '& .currency-select': {
    '& .MuiSvgIcon-root': {
      top: 'calc(50% - 0.7rem)',
    },
  },
  '& .MuiTabs-root.fund-transfer-tabs': {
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
      width: '100%',
      '&.Mui-selected': {
        color: theme.palette.typographyText.textMain,
      },
    },
    '& .MuiTabs-indicator': {
      height: '1px',
      backgroundColor: theme.palette.solidColor.white,
    },
  },
  '& .MuiSelect-select': {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: `${ theme.spacing(1.2) } !important`,
  },
  '& .MuiInputBase-root': {
    backgroundColor: theme.palette.solidColor.solidColor_12,
  },
  '& .select-label': {
    marginBottom: theme.spacing(0.3),
    fontWeight: '600',
  },
  '& .address-wrapper': {
    margin: theme.spacing(1.5, 0),
    '& .deposit-address': {
      border: `1px solid ${ theme.palette.solidColor.solidColor_12 }`,
      borderRadius: theme.spacing(0.313),
      padding: theme.spacing(0.6, 1.25),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      '& .MuiTypography-root': {
        overflow: 'auto',
        fontWeight: '600',
        fontSize: theme.spacing(1),
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: theme.palette.button.main,
        },
      },
      '& svg': {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
        fill: theme.palette.lightShade.light_04,
      },
      '& .MuiIconButton-root': {
        paddingRight: theme.spacing(0),
      },
    },
    '& .fund-amount-wrapper': {
      margin: theme.spacing(1, 0),
      '& .converted-amount': {
        float: 'right',
        fontSize: theme.spacing(0.95),
        color: theme.palette.lightShade.light_03,
        marginBottom: theme.spacing(0.3),
      },
    },
    '& .MuiInputBase-root': {
      backgroundColor: theme.palette.darkShade.dark_01,
    },
    '& .MuiInputBase-input': {
      padding: `${ theme.spacing(1.4, 1, 1, 1) } !important`,
    },
  },
  '& .deposit-bar-code': {
    textAlign: 'center',
  },
  '& .withdraw-btn': {
    marginTop: theme.spacing(1),
    width: '100%',
  },
}));

const CurrencyWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  '& .currency-detail': {
    fontWeight: '500',
    display: 'flex',
    '& svg': {
      marginRight: theme.spacing(0.625),
    },
  },
  '& .currency-amount': {
    color: theme.palette.lightShade.light_06,
    fontWeight: '600',
    marginRight: theme.spacing(0.625),
  },
}));

const FialModalWrapper = styled(Box)(({ theme }) => ({
  '& .MuiTypography-root': {
    textAlign: 'center',
    marginBottom: theme.spacing(2.5),
  },
  '& .fiat-content-wrapper': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '& .MuiSelect-select': {
      padding: `${ theme.spacing(1.1, 1, 1, 1) } !important`,
    },
    '& .MuiFormControl-root': {
      maxWidth: theme.spacing(15),
    },
    '& .MuiButtonBase-root': {
      minHeight: theme.spacing(3.2),
      marginLeft: theme.spacing(2),
      '&:hover': {
        '& svg': {
          color: theme.palette.button.main,
        },
      },
    },
  },
}));

export {
  HeaderWrapper,
  SearchFieldWrapper,
  UserNavHeaderWrapper,
  WalletDropdownWrapper,
  FundWrapper,
  CurrencyWrapper,
  FialModalWrapper,
};
