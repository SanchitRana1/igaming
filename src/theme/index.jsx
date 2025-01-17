import { createTheme } from '@mui/material';
import '@fontsource/ibm-plex-sans';

const theme = createTheme({
  spacing: (factor) => `${ factor }rem`,

  palette: {
    mode: 'dark',

    success: {
      light: '#25FF96',
      main: '#0BD580',
      dark: undefined,
    },

    danger: {
      light: '#FF4F4F',
      main: '#E62D2D',
      dark: '#B92C2C',
    },

    warning: {
      light: '#FFE921',
      main: '#FFBB4C',
      dark: '#FF9F2E',
    },

    lightShade: {
      main: '#FFFFFF',
      light_01: 'rgba(255, 255, 255, 0.1)',
      light_02: 'rgba(255, 255, 255, 0.2)',
      light_03: 'rgba(255, 255, 255, 0.3)',
      light_04: 'rgba(255, 255, 255, 0.4)',
      light_05: 'rgba(255, 255, 255, 0.5)',
      light_06: 'rgba(255, 255, 255, 0.6)',
      light_07: 'rgba(255, 255, 255, 0.7)',
      light_08: 'rgba(255, 255, 255, 0.8)',
      light_09: 'rgba(255, 255, 255, 0.9)',
    },

    darkShade: {
      main: '#000000',
      dark_01: 'rgba(0, 0, 0, 0.1)',
      dark_02: 'rgba(0, 0, 0, 0.2)',
      dark_03: 'rgba(0, 0, 0, 0.3)',
      dark_04: 'rgba(0, 0, 0, 0.4)',
      dark_05: 'rgba(0, 0, 0, 0.5)',
      dark_06: 'rgba(0, 0, 0, 0.6)',
      dark_07: 'rgba(0, 0, 0, 0.7)',
      dark_08: 'rgba(0, 0, 0, 0.8)',
      dark_09: 'rgba(0, 0, 0, 0.9)',
    },

    solidColor: {
      light: '#1F1F1F',
      main: '#FF4CED',
      dark: '#070707',
      white: '#FFFFFF',
      solidColor_01: '#101010',
      solidColor_02: '#212121',
      solidColor_03: '#171717',
      solidColor_04: '#1C1C1C',
      solidColor_05: '#131320',
      solidColor_06: '#797979',
      solidColor_07: '#261919',
      solidColor_08: '#380042',
      solidColor_09: '#2D2D2D',
      solidColor_10: '#D9D9D9',
      solidColor_11: '#3AD1E5',
      solidColor_12: '#2B2B2B',
      transparent: 'transparent',
      layoutBg: '#000000',
    },

    border: {
      light: '#2B2B2B',
      main: '#1F1F1F',
      dark: undefined,
      active: undefined,
      border_01: '#6D6D6D',
      border_02: '#131313',
      border_03: '#2C2635',
      border_04: '#19192A',
      border_05: '#D824E7',
      border_06: '#621c1c',
      border_07: '#3D3D3D',
      border_08: '#2A2A2A',
      border_09: '#4B4B4B',
      border_10: '#F474FF',
      border_11: '#6d4d6f',
      transparent: 'transparent',
    },

    gradientColor: {
      sportsbookCard:
        'radial-gradient(38.73% 41.89% at 86.52% 22.23%, rgba(11, 23, 32, 0.11) 0%, rgba(55, 124, 174, 0.00) 100%), radial-gradient(45.51% 50.35% at 12.96% 37.71%, rgba(36, 16, 45, 0.20) 0%, rgba(13, 18, 25, 0.00) 100%), linear-gradient(180deg, #111114 0%, #06060D 100%)',
      sportsbookList:
        'linear-gradient(180deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), radial-gradient(91.67% 98.24% at 39.83% 2.28%, rgba(39, 39, 39, 0.20) 0%, rgba(14, 14, 14, 0.20) 100%), #070707',
      tableFadeBottom: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.01) 0%, rgba(0, 0, 0, 1) 100%)',
      rankBg:
        'linear-gradient(120deg, rgba(67, 67, 67, 0.42) 0%, rgba(169, 169, 169, 0.42) 58%, rgba(29, 29, 29, 0.42) 100%)',
      copperReward: 'linear-gradient(to right, #FFA179 0%, #C4673E 100%)',
      bronzeReward: 'linear-gradient(to right, #FFA179 0%, #C4673E 100%)',
      silverReward: 'linear-gradient(to right, #6A6A6A 0%, #686868 100%)',
      goldReward: 'linear-gradient(to right, #FFDD64 0%, #FFC225 100%)',
      platinumReward: 'linear-gradient(to right, #587DFF 0%, #1061FF 100%)',
      jadeReward: 'linear-gradient(to right, #1CC400 0%, #01A81C 100%)',
      diamondReward: 'linear-gradient(to right, #1B84FF 0%, #0D4D69 100%)',
      aetherReward: 'linear-gradient(to right, #E22EFF 0%, #FF15F6 100%)',
      voidReward: 'linear-gradient(to right, #F78547 0%, #A85530 100%)',
      chairmanReward: 'linear-gradient(to right, #111420 0%, #000000 100%)',
      racesProgress: 'linear-gradient(to right, #3D3D3D 1%, #555555 96%, #434343 100%)',
      myBetsCard: 'linear-gradient(to bottom, rgba(95, 95, 95, 0) 0%, rgba(30, 30, 30, 0.2) 100%)',
    },

    header: {
      light: undefined,
      main: undefined,
      dark: undefined,
      borderLight: undefined,
      borderMain: undefined,
      borderDark: undefined,
    },

    footer: {
      light: undefined,
      main: undefined,
      dark: undefined,
      borderLight: undefined,
      borderMain: undefined,
      borderDark: undefined,
    },

    button: {
      light: '#2B2B2B',
      main: '#D824E7',
      dark: '#2C2C2C',
      active: '#FFFFFF',
      primary: '#5FE2FF',
      secondary: '#1DB575',
      borderLight: '#2B2B2B',
      borderMain: '#D824E7',
      borderDark: '#2C2C2C',
      borderActive: '#FFFFFF',
      borderPrimary: '#5FE2FF',
      borderSecondary: '#1DB575',
      contrastTextLight: '#797979',
      contrastTextMain: '#FFFFFF',
      contrastTextDark: '#2C2C2C',
      contrastTextActive: '#D824E7',
      contrastTextPrimary: '#031114',
      contrastTextSecondary: '#FFFFFF',
      button_01: '#070707',
      transparent: 'transparent',
    },

    formInput: {
      light: '#1E1E1E',
      main: '#1F1F1F',
      dark: '#111111',
      active: '#F474FF',
      borderLight: '#FFFFFF',
      borderMain: '#1F1F1F',
      borderDark: '#555555',
      borderActive: undefined,
      contrastTextLight: undefined,
      contrastTextMain: '#FFFFFF',
      contrastTextDark: undefined,
      contrastTextActive: '#F474FF',
      transparent: 'transparent',
      contrastPlaceholder: '#797979',
    },

    typographyText: {
      textLight: '#797979',
      textMain: '#FFFFFF',
      textDark: '#0B0B0B',
      textActive: '#F474FF',
      text_01: '#05C3FF',
      text_02: '#A5A5A5',
      text_03: '#3AD1E5',
      text_04: '#03E87A',
      text_05: '#FF6240',
      text_06: '#F1FF4B',
      text_07: '#D824E7',
      text_08: '#F25BFF',
    },
  },

  typography: {
    fontFamily: [ 'IBM Plex Sans' ].join(','),
  },

  customShadows: [ 'none', '0 0 0 100px #1F1F1F inset', '0 0 2px #FFFFFF', '0 0 2px #F474FF' ],

  textShadows: [ 'none', '0 0 4px #070707', '0 1px 4px rgba(225, 108, 236, 0.8)' ],

  breakpoints: {
    values: {
      xs: 0,
      sd: 425,
      sm: 600,
      md: 900,
      xm: 1025,
      lg: 1201,
      ml: 1367,
      xl: 1537,
      xxl: 1706,
      xxxl: 1920,
      customModal_lg: 1370,
      customModal_md: 814,
    },
  },

  layout: {
    maxWidth: '120rem',
  },

  components: {
    // MENU CUSTOMIZE
    MuiPopover: {
      styleOverrides: {
        root: {
          '& .MuiPopover-paper': {
            maxWidth: '16rem',
            backgroundColor: '#070707',
            backgroundImage: 'none',
            border: '1px solid #2B2B2B',
            borderRadius: '4px',
            overflow: 'hidden',
            padding: '0.5rem 0.5rem',
            '& .MuiList-root': {
              maxHeight: '15rem',
              overflowY: 'auto',
              padding: '0',
              '&::-webkit-scrollbar': {
                width: '0.25rem',
                height: '0.25rem',
                background: 'rgba(255, 255, 255, 0.5)',
              },
              '&::-webkit-scrollbar-thumb': {
                background: '#FF4CED',
              },
              '& .MuiMenuItem-root': {
                minHeight: 'unset',
                borderRadius: '0.25rem',
                fontFamily: 'Aeonik-Regular',
                color: '#FFFFFF',
                fontSize: '0.875rem',
                lineHeight: '1.2rem',
                padding: '0.5rem 0.75rem',
                transition: '300ms all',
                '&:hover': {
                  backgroundColor: '#2C2C2C',
                },
                '&.active': {
                  backgroundColor: '#FF4CED',
                },
              },
            },
          },
          '&.profile-menu-dropdown': {
            '& .MuiPopover-paper': {
              width: '100%',
            },
          },
          '&.message-pin-menu-dropdown': {
            '& .MuiPopover-paper': {
              width: '100%',
              maxWidth: '20.438rem',
              background:
                'radial-gradient(38.73% 41.89% at 86.52% 22.23%, rgba(11, 23, 32, 0.11) 0%, rgba(55, 124, 174, 0.00) 100%), radial-gradient(45.51% 50.35% at 12.96% 37.71%, rgba(36, 16, 45, 0.20) 0%, rgba(13, 18, 25, 0.00) 100%), linear-gradient(180deg, #111114 0%, #06060D 100%)',
              border: '1px solid #2B2B2B',
              marginTop: '0.25rem',
              '& .MuiList-root': {
                '& .MuiMenuItem-root': {
                  '&.close-btn': {
                    backgroundColor: '#171717',
                    textAlign: 'center',
                    justifyContent: 'center',
                    margin: '0.5rem 0 0.5rem 0',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                  '&.list-text-item': {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    pointerEvents: 'none',
                    padding: '0',
                    '& .user-img-name-box': {
                      display: 'flex',
                      pointerEvents: 'all',
                      marginBottom: '0.25rem',
                      '& img': {
                        width: '1.25rem',
                        height: '1.25rem',
                        objectFit: 'contain',
                        objectPosition: 'center',
                        display: 'inline-block',
                        marginRight: '0.5rem',
                      },
                      '& .user-name': {
                        fontFamily: 'IBM Plex Sans',
                        color: '#F474FF',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        lineHeight: '1rem',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                        textShadow: `-1px 1px 0 #2B2B2B, 1px 1px 0 #2B2B2B, 1px -1px 0 #2B2B2B, -1px -1px 0 #2B2B2B`,
                        padding: '1px',
                      },
                    },
                    '& .MuiListItemText-root': {
                      pointerEvents: 'all',
                      '& .MuiTypography-root': {
                        fontFamily: 'IBM Plex Sans',
                        color: '#FFFFFF',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        lineHeight: '1.5',
                        whiteSpace: 'wrap',
                      },
                    },
                    '&:hover': {
                      backgroundColor: 'transparent',
                    },
                  },
                },
              },
            },
            '&.message-pin-menu-dropdown-expand': {
              '& .MuiPopover-paper': {
                maxWidth: '29.188rem',
              },
            },
          },
        },
      },
    },

    // TABS MENU CUSTOMIZE
    MuiTabs: {
      styleOverrides: {
        root: {
          '&.tabs-menu': {
            '& .MuiTabs-scroller': {
              '& .MuiTabs-flexContainer': {
                gap: '1px',
                '& .MuiTab-root': {
                  minHeight: 'unset',
                  borderRadius: '0.25rem',
                  fontFamily: 'Aeonik-Regular',
                  color: '#FFFFFF',
                  fontSize: '0.875rem',
                  lineHeight: '1.2rem',
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  transition: '300ms all',
                  '&:hover': {
                    backgroundColor: '#2C2C2C',
                  },
                  '&.Mui-selected': {
                    backgroundColor: '#FF4CED',
                  },
                },
              },
              '& .MuiTabs-indicator': {
                display: 'none',
              },
            },
          },
          '&.profile-tabs-menu': {
            '& .MuiTabs-scroller': {
              '& .MuiTabs-flexContainer': {
                gap: '1px',
                '& .MuiTab-root': {
                  minHeight: 'unset',
                  borderRadius: '0.313rem',
                  fontFamily: 'Aeonik-Bold',
                  color: '#FFFFFF',
                  fontSize: '0.875rem',
                  lineHeight: '1.125rem',
                  textTransform: 'capitalize',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'flex-end',
                  padding: '0.5rem 0.75rem',
                  transition: '300ms all',
                  '& svg': {
                    width: '1.5rem',
                    height: '1.5rem',
                    fill: '#FFFFFF',
                  },
                  '&:hover': {
                    backgroundColor: '#2C2C2C',
                  },
                  '&.Mui-selected': {
                    backgroundColor: '#FF4CED',
                  },
                },
              },
              '& .MuiTabs-indicator': {
                display: 'none',
              },
            },
          },
        },
      },
    },

    // AUTOCOMPLETE DROPDOWN CUSTOMIZE
    MuiAutocomplete: {
      styleOverrides: {
        Popper: {
          width: '100%',
          maxWidth: '16rem',
          backgroundColor: '#070707',
          backgroundImage: 'none',
          border: '1px solid #2B2B2B',
          borderRadius: '4px',
          overflow: 'hidden',
          padding: '0.5rem 0.5rem',
          '& .MuiAutocomplete-label': {
            maxHeight: '9.563rem',
            overflowY: 'auto',
            padding: '0',
            '&::-webkit-scrollbar': {
              width: '0.25rem',
              height: '0.25rem',
              background: 'rgba(255, 255, 255, 0.5)',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#FF4CED',
            },
            '& .MuiAutocomplete-option': {
              borderRadius: '4px',
              fontFamily: 'Aeonik-Regular',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              lineHeight: '1.2rem',
              transition: '300ms all',
              '&:hover': {
                backgroundColor: '#FF4CED',
              },
            },
          },
        },
      },
    },

    // PAGINATION CUSTOMIZE
    MuiPagination: {
      styleOverrides: {
        root: {
          padding: '1rem',
        },
        ul: {
          justifyContent: 'center',
          flexWrap: 'nowrap',
          '& .MuiButtonBase-root': {
            minWidth: '2rem',
            height: '2rem',
            backgroundColor: '#2C2C2C',
            borderRadius: '2rem',
            color: '#FFFFFF',
            fontSize: '0.875rem',
            fontWeight: '400',
            lineHeight: 'normal',
            padding: '0.25rem',
            '& svg': {
              fill: '#FFFFFF',
            },
            '&:hover': {
              backgroundColor: '#FFFFFF',
              color: '#F474FF',
              '& svg': {
                fill: '#F474FF',
              },
            },
            '&.Mui-selected': {
              backgroundColor: '#D824E7',
              color: '#FFFFFF',
              '& svg': {
                fill: '#FFFFFF',
              },
            },
            '&.Mui-disabled': {
              opacity: '1',
              pointerEvents: 'auto',
              cursor: 'no-drop',
              '&:hover': {
                backgroundColor: '#2C2C2C',
                color: '#FFFFFF',
                '& svg': {
                  fill: '#FFFFFF',
                },
              },
            },
          },
          '& li:first-of-type': {
            marginRight: 'auto',
          },
          '& li:last-child': {
            marginLeft: 'auto',
          },
        },
      },
    },

    // DIALOG CUSTOMIZE
    MuiDialog: {
      styleOverrides: {
        root: {
          '&.img-preview-dialog': {
            '& .MuiBackdrop-root': {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            },
            '& .MuiDialog-paper': {
              width: '100%',
              backgroundColor: '#070707',
              borderRadius: '0',
              backgroundImage: 'none',
              '& .dialog-close-btn': {
                zIndex: '2',
                padding: '0.5rem',
                position: 'absolute',
                top: '1.063rem',
                right: '1.375rem',
                transition: '300ms all',
                '& svg': {
                  width: '1rem',
                  height: '1rem',
                  fill: '#FFFFFF',
                  transition: '300ms all',
                },
                '&:hover': {
                  '& svg': {
                    fill: '#F474FF',
                  },
                },
              },
              '& .MuiDialogContent-root': {
                height: '100%',
                padding: '2.75rem 3rem 3rem',
              },
            },
            '& .message-img-box': {
              width: '100%',
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              '& img': {
                maxWidth: '100%',
                maxHeight: '100%',
              },
            },
          },
        },
      },
    },

    // POPOVER CUSTOMIZE
    MuiPopper: {
      styleOverrides: {
        root: {
          '& .popper-close-btn': {
            backgroundColor: '#FF4F4F',
            border: '2px solid #070707',
            fill: '#0B0B0B',
            zIndex: '1',
            padding: '0.313rem',
            position: 'absolute',
            top: '-0.625rem',
            right: '-0.625rem',
            '& svg': {
              width: '0.625rem',
              height: '0.625rem',
              fill: '#0B0B0B',
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
          },
          '&.emoji-popper': {
            width: '100%',
            maxWidth: '20.375rem',
            zIndex: '1101',
            paddingBottom: '0.688rem',
            marginLeft: '-0.25rem !important',
            '& .EmojiPickerReact': {
              width: 'auto !important',
              height: '28.125rem !important',
            },
          },
          '@media (max-width: 599.95px)': {
            '&.emoji-popper': {
              width: 'calc(100dvw - 4.125rem)',
              '& .EmojiPickerReact': {
                height: '24rem !important',
              },
            },
          },
        },
      },
    },

    // PROGRESSBAR CUSTOMIZE
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          '& .MuiCircularProgress-svg': {
            color: '#2C2C2C',
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          '& .MuiLinearProgress-bar': {
            backgroundColor: '#2C2C2C',
          },
        },
      },
    },
  },
});

export default theme;
