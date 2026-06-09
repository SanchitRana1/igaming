import { Menu, styled } from '@mui/material';

const MenuWrapper = styled(Menu)(({ theme }) => ({
  '.MuiMenu-paper': {
    backgroundColor: theme.palette.oxfordBlue.main,
    backgroundImage: 'none',
    border: `1px solid ${theme.palette.policeBlue.main}`,
    borderRadius: theme.spacing(0.5),
    marginTop: theme.spacing(0.5),

    '.MuiList-root': {
      '--padding-MuiList-root': theme.spacing(0.5),
      backgroundColor: 'inherit',
      borderRadius: 'inherit',
      padding: 'var(--padding-MuiList-root) !important',

      '.MuiMenuItem-root': {
        backgroundColor: theme.palette.indigoRainbow.main,
        border: 0,
        borderRadius: theme.spacing(0.25),
        fontFamily: "'Lexend', serif",
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        overflow: 'hidden',
        padding: theme.spacing(0.5, 0.875),
        position: 'relative',
        transition: '200ms all ease-in-out',

        '&:not(:last-child)': {
          marginBottom: theme.spacing(0.125),
        },

        '&:hover': {
          backgroundColor: theme.palette.indigo.main,
        },

        '&.active, &.Mui-selected, &.Mui-focused': {
          backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.5)`,

          '&::before': {
            content: "''",
            width: '3px',
            height: '100%',
            backgroundColor: theme.palette.primary.main,
            position: 'absolute',
            top: theme.spacing(0),
            left: theme.spacing(0),
          },
        },
      },

      '.search-box': {
        width: 'calc(100% + var(--padding-MuiList-root) * 2)',
        backgroundColor: theme.palette.oxfordBlue.main,
        marginTop: 'calc(-0px - var(--padding-MuiList-root))',
        marginLeft: 'calc(-0px - var(--padding-MuiList-root))',
        padding: 'var(--padding-MuiList-root)',
        zIndex: 1,
        position: 'sticky',
        top: theme.spacing(0),
        left: theme.spacing(0),

        '.search-field-wrapper': {
          '.custom-input-field-box': {
            '.MuiFormControl-root.custom-text-field': {
              '.MuiInputBase-root': {
                borderRadius: `${theme.spacing(0.25)} !important`,

                '&:hover': {
                  backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25) !important`,

                  '.MuiOutlinedInput-notchedOutline': {
                    borderColor: `${theme.palette.primary.main} !important`,
                  },
                },

                '&.Mui-focused': {
                  backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25) !important`,

                  '.MuiOutlinedInput-notchedOutline': {
                    borderColor: `${theme.palette.secondary.main} !important`,
                  },
                },
              },
            },
          },
        },
      },
    },
  },

  '&.rewards-dropdown-menu': {
    '.MuiMenu-paper': {
      width: '100%',
      maxWidth: theme.spacing(20),

      '.MuiList-root': {
        '.MuiMenuItem-root': {
          backgroundColor: 'transparent',
          padding: theme.spacing(0),

          '&:not(:last-child)': {
            marginBottom: theme.spacing(0.25),
          },

          '.rewards-box': {
            width: '100%',
            backgroundColor: theme.palette.indigoRainbow.main,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'stretch',

            '.icon-box': {
              width: theme.spacing(3.875),
              minWidth: theme.spacing(3.875),
              backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.2)`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.spacing(0.75),

              svg: {
                width: theme.spacing(2),
                height: theme.spacing(2),
                fill: theme.palette.secondary.main,
              },

              img: {
                width: theme.spacing(2),
                height: theme.spacing(2),
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.text-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: theme.spacing(0.125),
              padding: theme.spacing(0.75, 1),

              '.title-text': {
                color: theme.palette.secondary.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.4,
              },

              '.subtitle-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 400,
                lineHeight: 1.4,
              },
            },

            '.btn-box': {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.spacing(0.75, 1, 0.75, 0),

              button: {
                minHeight: 'unset !important',
                fontSize: `${theme.spacing(0.75)} !important`,
                padding: `${theme.spacing(0.25, 0.5)} !important`,
              },
            },
          },
        },
      },
    },

    '.bottom-btn-box': {
      width: `calc(100% + ${theme.spacing(1)})`,
      backgroundColor: theme.palette.oxfordBlue.main,
      padding: theme.spacing(0.5),
      margin: theme.spacing(0, -0.5, -0.5),
      position: 'sticky',
      left: theme.spacing(0),
      bottom: theme.spacing(0),
    },
  },

  '&.notification-dropdown-menu': {
    '.MuiMenu-paper': {
      width: '100%',
      maxWidth: theme.spacing(20),

      '.MuiList-root': {
        '.MuiMenuItem-root': {
          backgroundColor: 'transparent',
          padding: theme.spacing(0),

          '&.active, &.Mui-selected, &.Mui-focused': {
            backgroundColor: 'transparent',

            '&::before': {
              backgroundColor: 'transparent',
            },
          },

          '.notification-box': {
            width: '100%',
            backgroundColor: theme.palette.indigoRainbow.main,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'stretch',

            '.icon-box': {
              width: theme.spacing(3.875),
              minWidth: theme.spacing(3.875),
              backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.2)`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: theme.spacing(0.75),

              svg: {
                width: theme.spacing(2),
                height: theme.spacing(2),
                // fill: theme.palette.secondary.main,
              },

              img: {
                width: theme.spacing(2),
                height: theme.spacing(2),
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.text-box': {
              width: '100%',
              display: 'flex',
              flex: 1,
              minWidth: 0,
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: theme.spacing(0.125),
              padding: theme.spacing(0.75, 1),

              // '.title-text': {
              //   // color: theme.palette.secondary.main,
              //   fontSize: theme.spacing(0.875),
              //   fontWeight: 500,
              //   lineHeight: 1.4,
              //   display: '-webkit-box',
              //   WebkitLineClamp: 1,
              // },
              '.title-text': {
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.4,

                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',

                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'normal',
                minWidth: 0,
              },

              '.subtitle-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 400,
                lineHeight: 1.4,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'normal',
              },

              '.subtitle-text img': {
                width: theme.spacing(1),
                height: theme.spacing(1),
                objectFit: 'contain',
                verticalAlign: 'middle',
                marginRight: theme.spacing(0.25),
              },

              '.time-text': {
                color: theme.palette.spanishGray.main,
                fontSize: theme.spacing(0.625),
                fontWeight: 400,
                lineHeight: 1.4,
                textAlign: 'right',
                display: 'block',
                marginTop: theme.spacing(0.25),
                marginLeft: 'auto',
              },
            },

            '&.is-read': {},
          },
        },
      },
    },

    '.bottom-btn-box': {
      width: `calc(100% + ${theme.spacing(1)})`,
      backgroundColor: theme.palette.oxfordBlue.main,
      padding: theme.spacing(0.5),
      margin: theme.spacing(0, -0.5, -0.5),
      position: 'sticky',
      left: theme.spacing(0),
      bottom: theme.spacing(0),
    },
  },

  '&.wallet-dropdown-menu': {
    '.MuiMenu-paper': {
      width: 'fit-content',
      scrollbarWidth: 'none',

      '.MuiList-root': {
        padding: `${theme.spacing(0)} !important`,

        '.list-box': {
          width: '100%',
          maxHeight: theme.spacing(18),
          borderTop: `1px solid ${theme.palette.policeBlue.main}`,
          borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItem: 'flex-start',
          flexDirection: 'column',
          overflowY: 'auto',
          scrollbarColor: `${theme.palette.policeBlue.main} ${theme.palette.oxfordBlue.main}`,

          '.MuiMenuItem-root': {
            width: '100%',
            minHeight: theme.spacing(2.25),
            backgroundColor: 'transparent',
            borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
            borderRadius: theme.spacing(0),
            padding: theme.spacing(0.5, 0.625),
            marginBottom: theme.spacing(0),
            transition: '200ms all ease-in-out',

            '&.currency-item': {
              width: '100%',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: theme.spacing(0.75),
              transition: '200ms all ease-in-out',

              '.icon-box': {
                width: theme.spacing(1),
                minWidth: theme.spacing(1),
                height: theme.spacing(1),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1,
                padding: theme.spacing(0.5),
                transition: '200ms all ease-in-out',

                svg: {
                  width: 'inherit',
                  height: 'inherit',
                  fill: theme.palette.white.main,
                  transition: '200ms all ease-in-out',
                },

                img: {
                  width: 'inherit',
                  height: 'inherit',
                  objectFit: 'contain',
                  objectPosition: 'center',
                },
              },

              '.MuiTypography-root': {
                fontFamily: "'Lexend', serif",
                color: theme.palette.coolGrey.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.2,

                '&.currency-name': {
                  color: theme.palette.white.main,
                  fontWeight: 600,
                },
              },
            },

            '&:hover': {
              backgroundColor: theme.palette.indigo.main,
            },
          },
        },

        '.currency-search-box': {
          backgroundColor: theme.palette.oxfordBlue.main,
          padding: theme.spacing(0.5),
          zIndex: 2,
          position: 'sticky',
          top: theme.spacing(0),
          left: theme.spacing(0),

          '.custom-input-field-box': {
            width: '100%',
            marginBottom: theme.spacing(0),
          },
        },

        '.bottom-box': {
          backgroundColor: theme.palette.indigoRainbow.main,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          zIndex: 1,
          position: 'sticky',
          left: theme.spacing(0),
          bottom: theme.spacing(0),

          '.bonus-balance-box': {
            width: '100%',
            minHeight: theme.spacing(2.25),
            backgroundColor: 'transparent',
            borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
            borderRadius: theme.spacing(0),
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.75),
            padding: theme.spacing(0.5, 0.625),
            marginBottom: theme.spacing(0),
            transition: '200ms all ease-in-out',

            '.icon-box': {
              width: theme.spacing(1),
              minWidth: theme.spacing(1),
              height: theme.spacing(1),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 1,
              padding: theme.spacing(0.5),
              transition: '200ms all ease-in-out',

              svg: {
                width: 'inherit',
                height: 'inherit',
                fill: theme.palette.white.main,
                transition: '200ms all ease-in-out',
              },

              img: {
                width: 'inherit',
                height: 'inherit',
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.MuiTypography-root': {
              fontFamily: "'Lexend', serif",
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.2,

              '&.label-text': {
                fontWeight: 600,
              },
            },

            '.info-icon-box': {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              marginLeft: theme.spacing(0.25),

              '.info-icon': {
                width: theme.spacing(1),
                height: theme.spacing(1),
                fill: theme.palette.coolGrey.main,
                transition: 'fill 200ms ease-in-out',

                '&:hover': {
                  fill: theme.palette.white.main,
                },
              },
            },

            '&:hover': {
              backgroundColor: theme.palette.indigo.main,
            },
          },

          '.custom-input-field-box': {
            width: '100%',
            marginBottom: theme.spacing(0),

            '&:not(:last-child)': {
              borderBottom: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.2)`,
            },

            '.MuiFormControlLabel-root': {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              padding: theme.spacing(0, 0, 0, 1),
              margin: theme.spacing(0),
            },
          },
        },

        '.tabs-wrapper': {
          '.tabs-box': {
            '.tabs-nav-box': {
              marginBottom: theme.spacing(0),
              '.MuiTabs-root': {
                backgroundColor: theme.palette.cetaceanBlue.main,
                borderRadius: theme.spacing(0),

                '.MuiButtonBase-root.MuiTab-root': {
                  width: `calc(100% / 2 - ${theme.spacing(0.5)})`,
                  borderRadius: theme.spacing(0.25),
                  flexGrow: 1,

                  '&.Mui-selected': {
                    '--tab-btn-color': theme.palette.oxfordBlue.main,
                  },
                },

                '.MuiTabs-scroller': {
                  borderRadius: theme.spacing(0.25),

                  '.MuiTabs-indicator': {
                    height: '100%',
                    background: 'none',
                    backgroundColor: theme.palette.secondary.main,
                    borderBottom: `3px solid ${theme.palette.secondary.main}`,
                    borderRadius: theme.spacing(0.25),
                  },
                },
              },
            },
          },
        },
      },
    },
  },

  '&.currency-dropdown-menu, &.bonus-dropdown-menu': {
    '.MuiMenu-paper': {
      '.MuiList-root': {
        '.MuiMenuItem-root': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),

          img: {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            objectFit: 'contain',
            objectPosition: 'center',
          },

          '.MuiTypography-root': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
          },
        },

        '.currency-search-box': {
          '.custom-input-field-box': {
            width: '100%',
            marginBottom: theme.spacing(0.5),
          },
        },
      },
    },
  },
}));

export default MenuWrapper;
