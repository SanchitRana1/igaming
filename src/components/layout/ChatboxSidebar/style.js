import { Box, styled } from '@mui/material';

const ChatboxWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.betSlipWidth,
  height: '100dvh',
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `-1px 0 ${theme.palette.policeBlue.main}`,
  zIndex: 52,
  overflow: 'hidden',
  position: 'fixed',
  top: theme.spacing(0),
  right: `-${theme.layoutComponent.betSlipWidth}`,
  // right: theme.spacing(0),
  transition: '500ms all ease-in-out',

  '.chatbox-wrap': {
    height: 'inherit',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexDirection: 'column',
    overflow: 'hidden',

    '.chatbox-header': {
      width: '100%',
      height: theme.layoutComponent.headerHeight,
      minHeight: theme.layoutComponent.headerHeight,
      backgroundColor: theme.palette.oxfordBlue.main,
      boxShadow: `0 1px ${theme.palette.policeBlue.main}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      overflow: 'hidden',
      zIndex: 1,
      padding: theme.spacing(0.5, 0.75),
      position: 'sticky',
      top: theme.spacing(0),

      '.header-text-box': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        svg: {
          width: theme.spacing(1.125),
          height: theme.spacing(1.125),
          fill: theme.palette.white.main,
        },

        '.header-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1),
          fontWeight: 500,
          lineHeight: 1.4,
        },
      },

      '.custom-menu-dropdown-box': {
        '.text-btn': {
          padding: `${theme.spacing(0)} !important`,

          '&:hover': {
            backgroundColor: `transparent !important`,
          },

          '&:hover:not(:disabled)': {
            transform: 'none !important',
          },

          '&:active:not(:disabled)': {
            transform: 'none !important',
          },
        },
      },

      '.close-btn-box': {
        height: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        display: 'flex',
        alignItems: 'center',
        zIndex: 1,

        button: {
          svg: {
            width: `${theme.spacing(1)} !important`,
            height: `${theme.spacing(1)} !important`,
          },
        },
      },
    },

    '.chatbox-sub-header': {
      width: '100%',

      '.btn-tabs-box': {
        padding: theme.spacing(0.5, 0.75),

        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
              backgroundColor: theme.palette.tertiary.main,
              marginBottom: theme.spacing(0),
            },
          },
        },
      },

      '.clear-btn-box': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: theme.spacing(0.25),
        padding: theme.spacing(0.125, 0.375),
      },

      '.MuiDivider-root': {
        borderColor: theme.palette.policeBlue.main,
      },
    },

    '.chatbox-body': {
      width: '100%',
      height: `calc(100% - ${theme.layoutComponent.headerHeight})`,
      backgroundColor: theme.palette.oxfordBlue.main,
      flexGrow: '1',
      overflowY: 'auto',
      zIndex: 0,
      padding: theme.spacing(0, 0.75),
      margin: `${theme.spacing(0)} auto ${theme.spacing(0.75)}`,
      position: 'relative',
      scrollbarWidth: 'none',

      '.chatbox-body-inner': {
        width: '100%',
        height: '100%',
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.75),
        position: 'relative',
      },

      '.chat-message-bubble': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),
        padding: theme.spacing(0.5, 0.625),

        '.chat-message-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.375),

          '.user-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            '.user-icon-box': {
              width: theme.spacing(1.25),
              minWidth: theme.spacing(1.25),
              height: theme.spacing(1.25),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              img: {
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.user-name-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.1,
            },

            '.reply-btn': {
              width: `${theme.spacing(1.5)} !important`,
              minWidth: `${theme.spacing(1.5)} !important`,
              height: `${theme.spacing(1.5)} !important`,
              opacity: 0,
              pointerEvents: 'none',
              padding: `${theme.spacing(0.25)} !important`,
              marginLeft: 'auto !important',

              svg: {
                width: `${theme.spacing(0.875)} !important`,
                height: `${theme.spacing(0.875)} !important`,
              },
            },
          },

          '.chat-message-text-box': {
            width: '100%',

            '.user-chat-message-box': {
              width: '100%',
              lineHeight: 1.1,

              '.message-text, .mention-text': {
                fontSize: theme.spacing(0.875),
              },

              '.message-text': {
                color: theme.palette.brightGray.main,
                fontWeight: 400,
                display: 'inline',
              },

              '.mention-text': {
                color: theme.palette.secondary.main,
                fontWeight: 600,
                display: 'inline',
              },
            },
          },

          '.reply-chat-message-box': {
            width: '100%',
            backgroundColor: theme.palette.cetaceanBlue.main,
            borderLeft: `2px solid ${theme.palette.primary.main}`,
            borderRadius: theme.spacing(0.5),
            padding: theme.spacing(0.5, 0.625),

            '.reply-user-name-text, .reply-message-text': {
              fontSize: theme.spacing(0.875),
              lineHeight: 1.4,
              display: 'block',
            },

            '.reply-user-name-text': {
              color: theme.palette.spanishGray.main,
              fontWeight: 600,
            },

            '.reply-message-text': {
              color: theme.palette.platinum.main,
              fontWeight: 400,
            },
          },
        },

        '&:hover': {
          '.chat-message-box': {
            '.user-box': {
              '.reply-btn': {
                opacity: 1,
                pointerEvents: 'auto',
              },
            },
          },
        },
      },

      '.chat-message-bubble': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),
        padding: theme.spacing(0.5, 0.625),

        '.chat-message-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.375),

          '.user-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            '.user-icon-box': {
              width: theme.spacing(1.25),
              minWidth: theme.spacing(1.25),
              height: theme.spacing(1.25),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              img: {
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },

            '.user-name-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.1,
            },

            '.reply-btn': {
              width: `${theme.spacing(1.5)} !important`,
              minWidth: `${theme.spacing(1.5)} !important`,
              height: `${theme.spacing(1.5)} !important`,
              opacity: 0,
              pointerEvents: 'none',
              padding: `${theme.spacing(0.25)} !important`,
              marginLeft: 'auto !important',

              svg: {
                width: `${theme.spacing(0.875)} !important`,
                height: `${theme.spacing(0.875)} !important`,
              },
            },
          },

          '.chat-message-text-box': {
            width: '100%',

            '.user-chat-message-box': {
              width: '100%',
              lineHeight: 1.1,

              '.message-text, .mention-text': {
                fontSize: theme.spacing(0.875),
              },

              '.message-text': {
                color: theme.palette.brightGray.main,
                fontWeight: 400,
                display: 'inline',
              },

              '.mention-text': {
                color: theme.palette.secondary.main,
                fontWeight: 600,
                display: 'inline',
              },
            },
          },

          '.reply-chat-message-box': {
            width: '100%',
            backgroundColor: theme.palette.oxfordBlue.main,
            borderLeft: `2px solid ${theme.palette.primary.main}`,
            borderRadius: theme.spacing(0.5),
            padding: theme.spacing(0.5, 0.625),

            '.reply-user-name-text, .reply-message-text': {
              fontSize: theme.spacing(0.875),
              lineHeight: 1.4,
              display: 'block',
            },

            '.reply-user-name-text': {
              color: theme.palette.spanishGray.main,
              fontWeight: 600,
            },

            '.reply-message-text': {
              color: theme.palette.platinum.main,
              fontWeight: 400,
            },
          },
        },

        '&:hover': {
          '.chat-message-box': {
            '.user-box': {
              '.reply-btn': {
                opacity: 1,
                pointerEvents: 'auto',
              },
            },
          },
        },
      },
    },

    '.chatbox-footer': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderTop: `1px solid ${theme.palette.policeBlue.main}`,
      padding: theme.spacing(1, 0.75),

      '.custom-input-field-box': {
        marginBottom: theme.spacing(0),

        '.MuiFormControl-root.custom-text-field': {
          '.MuiInputBase-root': {
            alignItems: 'flex-end !important',

            '.MuiInputBase-input': {
              maxHeight: theme.spacing(6.25),
            },

            '.MuiInputAdornment-root': {
              paddingBottom: `${theme.spacing(0.5)} !important`,
              paddingRight: `${theme.spacing(0.5)} !important`,

              '.MuiButtonBase-root': {
                borderRadius: `${theme.spacing(0.5)} !important`,
                marginTop: 'auto !important',

                svg: {
                  fill: `${theme.palette.white.main} !important`,
                },
              },
            },
          },
        },
      },
    },
  },

  '&.chatbox-open': {
    right: theme.spacing(0),
    transition: '500ms all ease-in-out',

    '.chatbox-wrap': {
      '.chatbox-body': {},
    },
  },

  [theme.breakpoints.down('xl')]: {
    boxShadow: 'none',
    right: '-100%',

    '&.chatbox-open': {
      right: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.chatbox-wrap': {
      '.chatbox-header': {
        height: theme.layoutComponent.headerHeightSmall,
        minHeight: theme.layoutComponent.headerHeightSmall,
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    maxWidth: 'unset',
    height: `calc(100dvh - ${theme.layoutComponent.mobileNavbarHeight})`,
  },
}));

export default ChatboxWrapper;
