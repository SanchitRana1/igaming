import { Box, Menu, styled } from '@mui/material';

const HeaderWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: '100%',
  height: theme.layoutComponent.headerHeight,
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `0 1px ${theme.palette.policeBlue.main}`,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingLeft: theme.layoutComponent.sideNavBarWidth,
  zIndex: 50,
  position: 'fixed',
  top: theme.spacing(0),
  left: theme.spacing(0),
  transition: '200ms all ease-in-out',

  '&.sidenavbar-open': {
    paddingLeft: theme.layoutComponent.sideNavBarWidthExpand,
  },

  '&.bet-slip-open': {
    paddingRight: theme.layoutComponent.betSlipWidth,
  },

  '.header-wrap': {
    width: '100%',
    maxWidth: theme.spacing(105),
    height: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(0.5, 2),
    margin: `${theme.spacing(0)} auto`,

    '.brand-logo-box': {
      width: '100%',
      maxWidth: theme.spacing(7.125),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      img: {
        width: '100%',
        maxWidth: '100%',
        height: 'auto',
      },
    },

    '.auth-btn-box': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.5),
    },

    '.header-profile-wrap': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.125),

      '.profile-dropdown-box': {
        marginLeft: theme.spacing(0.625),

        '.icon-base-btn': {
          padding: `${theme.spacing(0)} !important`,

          '.MuiAvatar-root': {
            '.MuiAvatar-img': {
              width: '100% !important',
              height: '100% !important',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },
        },
      },
    },

    '.header-wallet-wrap': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      '.wallet-dropdown-box': {
        '.base-btn': {
          paddingLeft: `${theme.spacing(0.625)} !important`,
          paddingRight: `${theme.spacing(0.625)} !important`,

          '.MuiButton-icon': {
            img: {
              width: `${theme.spacing(1.25)} !important`,
              height: `${theme.spacing(1.25)} !important`,
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    height: theme.layoutComponent.headerHeightSmall,
    paddingLeft: theme.layoutComponent.sideNavBarWidth,

    '.header-wrap': {
      padding: theme.spacing(0.5, 0.875, 0.5, 0),
    },

    '&.sidenavbar-open': {
      paddingLeft: theme.layoutComponent.sideNavBarWidth,
    },

    '&.bet-slip-open': {
      paddingRight: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('md')]: {
    '.header-wrap': {
      gap: theme.spacing(0.25),

      '.brand-logo-box': {
        maxWidth: theme.spacing(6),
      },

      '.header-profile-wrap': {
        gap: theme.spacing(0.25),

        '.profile-dropdown-box': {
          marginLeft: theme.spacing(0),
        },
      },

      '.header-wallet-wrap': {
        marginLeft: 'auto',
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.header-wrap': {
      '.brand-logo-box': {
        maxWidth: theme.spacing(5),
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.header-wrap': {
      '.brand-logo-box': {
        maxWidth: theme.spacing(4),
      },
    },
  },
}));

const UserNavHeaderWrapper = styled(Box)({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: 8,
  marginLeft: 'auto',
  '& .active-currency-wrapper svg': {
    width: 'auto',
    height: 'auto',
    marginRight: 4,
  },
  '& .profile-menu-dropdown-box .profile-menu-btn': {
    width: 146.5,
    height: 38,
    backgroundColor: '#2C2C2E',
    borderRadius: 0,
    justifyContent: 'flex-start',
    overflow: 'hidden',
    padding: '8px 16px',
    marginRight: -36,
    transform: 'skewX(-24deg)',
  },
  '& .profile-menu-dropdown-box .profile-menu-btn .MuiButton-startIcon': {
    margin: '0 7px 0 0',
    transform: 'skewX(24deg)',
  },
  '& .profile-menu-dropdown-box .profile-menu-btn .MuiButton-startIcon .MuiAvatar-root': {
    width: 20,
    height: 20,
  },
  '& .profile-menu-dropdown-box .profile-menu-btn .MuiButton-endIcon': {
    margin: '0 0 0 7px',
    transform: 'skewX(24deg)',
  },
  '& .profile-menu-dropdown-box .profile-menu-btn .MuiButton-endIcon svg': {
    width: 5,
    height: 5,
    fill: '#FFFFFF',
  },
  '& .profile-menu-dropdown-box .profile-menu-btn .text-box': {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
    transform: 'skewX(24deg)',
  },
  '& .text-box .user-name': {
    width: 60,
    fontFamily: 'Aeonik-Bold',
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 14.4,
    letterSpacing: 0.25,
    textTransform: 'uppercase',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  '& .text-box .subtitle-text': {
    fontFamily: 'Aeonik-Regular',
    color: '#00FF85',
    fontSize: 14,
    lineHeight: 14.4,
    textAlign: 'left',
  },
  '& .profile-picture': {
    width: 20,
    height: 20,
    borderRadius: 9.6,
  },
});

const SearchFieldWrapper = styled(Box)({
  '& .search-field-box': {
    width: '100%',
    maxWidth: 123.5,
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
  },
  '& .MuiFormControl-root .MuiInputBase-root': {
    fontFamily: 'Aeonik-Bold',
    backgroundColor: '#1C1C1E',
    borderRadius: 2,
    paddingLeft: 6,
  },
  '& .MuiInputBase-input': {
    fontSize: 14,
    lineHeight: 16,
    padding: '6px 8px 6px 4px',
  },
  '& .MuiInputBase-input::placeholder': {
    fontFamily: 'Aeonik-Bold',
    color: '#8E8E93',
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 16,
    opacity: 1,
  },
  '& .MuiInputBase-input:-webkit-autofill': {
    backgroundColor: 'transparent !important',
    boxShadow: '0 0 0 1000px #1C1C1E inset',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderWidth: 1,
    borderColor: '#3A3A3C',
    inset: 0,
  },
  '& .MuiOutlinedInput-notchedOutline legend': {
    display: 'none',
  },
  '& .MuiInputAdornment-root svg': {
    width: 8,
    height: 8,
    fill: '#FFFFFF',
  },
});

const WalletDropdownWrapper = styled(Menu)({
  top: 5.6,
  '& .MuiPaper-root': {
    maxWidth: 'unset',
  },
  '& .search-wrapper': {
    padding: 0,
    marginBottom: 4,
  },
  '& .MuiFormControl-root svg': {
    width: 8,
    height: 8,
    fill: '#8E8E93',
  },
  '& .MuiInputBase-input': {
    padding: '7.2px 8px 4.8px 8px',
  },
  '& .MuiInputBase-input::placeholder': {
    color: '#8E8E93',
    opacity: 1,
  },
  '& .MuiMenuItem-root .currency-wrapper': {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  '& .currency-wrapper .currency-detail': {
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    marginRight: 5,
  },
  '& .currency-wrapper .currency-detail svg': {
    marginRight: 5,
  },
  '& .currency-wrapper .currency-amount': {
    fontWeight: 600,
    marginLeft: 5,
  },
  '& .fiat-radio-wrapper': {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-between',
    padding: '3px 6px',
  },
  '& .fiat-radio-wrapper .MuiFormControlLabel-root': {
    justifyContent: 'end',
    padding: 0,
    margin: 0,
    position: 'relative',
    left: 6,
  },
});

const FundWrapper = styled(Box)({
  '& .currency-select .MuiSvgIcon-root': {
    top: 'calc(50% - 0.7rem)',
  },
  '& .MuiTabs-root.fund-transfer-tabs': {
    minHeight: 'unset',
    marginBottom: 16,
  },
  '& .MuiTabScrollButton-root': {
    backgroundColor: '#444',
    borderRadius: 2,
    color: '#FFFFFF',
  },
  '& .MuiTabs-scroller': {
    borderBottom: '1px solid #333',
  },
  '& .MuiTab-root': {
    minWidth: 'unset',
    minHeight: 'unset',
    fontFamily: 'Aeonik-Bold',
    color: '#9E9E9E',
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 1,
    textTransform: 'capitalize',
    padding: '10px 16px',
    width: '100%',
  },
  '& .MuiTab-root.Mui-selected': {
    color: '#FFFFFF',
  },
  '& .MuiTabs-indicator': {
    height: 1,
    backgroundColor: '#FFF',
  },
  '& .MuiSelect-select': {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: '9.6px !important',
  },
  '& .MuiInputBase-root': {
    backgroundColor: '#333',
  },
  '& .select-label': {
    marginBottom: 2.4,
    fontWeight: 600,
  },
  '& .address-wrapper': {
    margin: '12px 0',
  },
  '& .deposit-address': {
    border: '1px solid #333',
    borderRadius: 2.5,
    padding: '4.8px 10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  '& .deposit-address .MuiTypography-root': {
    overflow: 'auto',
    fontWeight: 600,
    fontSize: 16,
  },
  '& .deposit-address .MuiTypography-root::-webkit-scrollbar-thumb': {
    backgroundColor: '#888',
  },
  '& .deposit-address svg': {
    width: 12,
    height: 12,
    fill: '#B0B0B0',
  },
  '& .deposit-address .MuiIconButton-root': {
    paddingRight: 0,
  },
  '& .fund-amount-wrapper': {
    margin: '8px 0',
  },
  '& .converted-amount': {
    float: 'right',
    fontSize: 15.2,
    color: '#AAAAAA',
    marginBottom: 2.4,
  },
  '& .deposit-bar-code': {
    textAlign: 'center',
  },
  '& .withdraw-btn': {
    marginTop: 8,
    width: '100%',
  },
});

const CurrencyWrapper = styled(Box)({
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  flexWrap: 'wrap',
  '& .currency-detail': {
    fontWeight: 500,
    display: 'flex',
  },
  '& .currency-detail svg': {
    marginRight: 5,
  },
  '& .currency-amount': {
    color: '#B0B0B0',
    fontWeight: 600,
    marginRight: 5,
  },
});

const FialModalWrapper = styled(Box)({
  '& .MuiTypography-root': {
    textAlign: 'center',
    marginBottom: 20,
  },
  '& .fiat-content-wrapper': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  '& .fiat-content-wrapper .MuiSelect-select': {
    padding: '8.8px 8px 8px 8px !important',
  },
  '& .fiat-content-wrapper .MuiFormControl-root': {
    maxWidth: 120,
  },
  '& .fiat-content-wrapper .MuiButtonBase-root': {
    minHeight: 25.6,
    marginLeft: 16,
  },
  '& .fiat-content-wrapper .MuiButtonBase-root:hover svg': {
    color: '#1976d2',
  },
});
export {
  HeaderWrapper,
  SearchFieldWrapper,
  UserNavHeaderWrapper,
  WalletDropdownWrapper,
  FundWrapper,
  CurrencyWrapper,
  FialModalWrapper,
};
