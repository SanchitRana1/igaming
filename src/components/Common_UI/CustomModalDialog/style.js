import { Dialog, styled } from '@mui/material';

const ModalDialog = styled(Dialog)(({ theme, isWaitlist }) => ({
  '.MuiModal-backdrop': {
    backgroundColor: `rgba(${theme.palette.black.mainOpacity}, ${isWaitlist ? 0.95 : 0.75})`,
    // backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.925)`,
    backdropFilter: 'blur(0px)',
  },

  '.MuiDialog-container': {
    alignItems: 'center',

    '.MuiDialog-paper': {
      backgroundColor: theme.palette.oxfordBlue.main,
      backgroundImage: 'none !important',
      border: `1px solid ${theme.palette.policeBlue.main}`,
      borderRadius: theme.spacing(0.75),
      display: 'flex',
      flexDirection: 'row',
      overflow: 'hidden',
      position: 'relative',
      transition: '200ms all ease-in-out !important',

      '.close-btn': {
        width: `${theme.spacing(1.5)} !important`,
        minWidth: `${theme.spacing(1.5)} !important`,
        height: `${theme.spacing(1.5)} !important`,
        padding: `${theme.spacing(0.375)} !important`,
        position: 'absolute !important',
        top: theme.spacing(0.375),
        right: theme.spacing(0.375),
        transition: '200ms all ease-in-out !important',
        pointeEvents: 'auto !important',
        zIndex: '2000 !important',

        svg: {
          width: `${theme.spacing(0.625)} !important`,
          height: `${theme.spacing(0.625)} !important`,
        },

        '@media (hover: hover) and (pointer: fine)': {
          '&:hover': {
            transform: 'rotate(90deg) !important',
          },
        },
      },

      '.MuiDialogTitle-root': {
        '--title-text-color': theme.palette.white.main,
        backgroundColor: theme.palette.tertiary.main,
        color: 'var(--title-text-color)',
        fontSize: theme.spacing(1.25),
        fontWeight: 700,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        padding: theme.spacing(1, 1.25),

        '.dialog-title-text': {
          color: 'inherit',
          fontSize: 'inherit',
          fontWeight: 'inherit',
          lineHeight: 'inherit',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.75),

          'svg, img': {
            width: theme.spacing(1.375),
            height: theme.spacing(1.375),
          },

          svg: {
            fill: 'var(--title-text-color)',
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
            filter:
              'brightness(0) saturate(100%) invert(100%) sepia(100%) saturate(0%) hue-rotate(307deg) brightness(104%) contrast(103%)',
          },
        },

        '.brand-logo-box': {
          width: '100%',
          maxWidth: theme.spacing(5),

          img: {
            width: '100%',
            maxWidth: '100%',
            height: 'auto',
          },
        },
      },

      '.MuiDialogContent-root': {
        padding: theme.spacing(1.25, 1.25, 0),
        marginBottom: theme.spacing(1.5),
      },

      '.dialog-content-wrap': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      },

      '.dialog-auth-bg-img': {
        margin: theme.spacing(0),
      },
    },
  },

  '&.login-modal-dialog, &.register-modal-dialog': {
    '.MuiDialog-container': {
      '.MuiDialog-paper': {
        height: '100%',
        maxHeight: theme.spacing(46),

        '.MuiDialogTitle-root': {
          backgroundColor: 'transparent !important',
        },

        '.dialog-auth-bg-img': {
          width: '100%',
          maxWidth: theme.spacing(21.25),
          backgroundImage: isWaitlist
            ? "url('../../../../assets/images/stock-images/auth-modal-bg-img_1.jpg')"
            : "url('../../../../assets/images/stock-images/auth-modal-bg-img.webp')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexDirection: 'column',
          gap: theme.spacing(2),
          padding: theme.spacing(2.5, 1.25),

          '.brand-logo': {
            width: '100%',
            maxWidth: theme.spacing(5.875),
            height: 'auto',
            display: 'block',
          },

          '.bi-logo': {
            width: '100%',
            maxWidth: theme.spacing(15),
            height: 'auto',
            display: 'block',
            margin: 'auto',
          },

          '.auth-img-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 600,
            lineHeight: 1.4,
            textAlign: 'center',
          },
        },
      },
    },
  },

  '&.deposit-modal-dialog': {
    '.MuiDialog-container': {
      '.MuiDialog-paper': {
        '.MuiDialogContent-root': {
          padding: theme.spacing(0),
          marginBottom: theme.spacing(0),
        },
      },
    },
  },

  '&.how-it-works-modal-dialog': {
    '.MuiDialog-container': {
      '.MuiDialog-paper': {
        '.MuiDialogContent-root': {
          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,

            '&:not(:last-child)': {
              marginBottom: theme.spacing(0.5),
            },
          },
        },
      },
    },
  },

  '&.tip-rain-modal-dialog': {
    '.MuiDialog-container': {
      '.MuiDialog-paper': {
        '.MuiDialogContent-root': {
          '.para-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            marginBottom: theme.spacing(1),
          },

          '.custom-input-field-box': {
            '.MuiFormControl-root.custom-text-field': {
              '.MuiInputBase-root': {
                '.MuiInputAdornment-root': {
                  '.custom-menu-dropdown-box': {
                    '.base-btn': {
                      padding: `${theme.spacing(0.5, 0.625)} !important`,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },

  '&.tip-information-modal-dialog': {
    '.MuiDialog-container': {
      '.MuiDialog-paper': {
        '.MuiDialogContent-root': {
          '.tip-information-box': {
            width: '100%',
            backgroundColor: theme.palette.tertiary.main,
            borderRadius: theme.spacing(0.5),
            display: 'flex',
            flexDirection: 'column',

            '.tip-information-list-item': {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: theme.spacing(0.5),
              padding: theme.spacing(0.75, 1),

              '&:not(:last-child)': {
                borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
              },

              '.info-box': {
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: theme.spacing(0.5),

                '.info-icon-box': {
                  width: theme.spacing(1.125),
                  minWidth: theme.spacing(1.125),
                  height: theme.spacing(1.125),
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',

                  'svg, img': {
                    width: '100%',
                    height: '100%',
                  },

                  svg: {
                    fill: theme.palette.white.main,
                  },

                  img: {
                    objectFit: 'contain',
                    objectPosition: 'center',
                  },
                },

                '.info-text': {
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 600,
                  lineHeight: 1.4,
                },
              },

              '.label-text': {
                color: theme.palette.coolGrey.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.MuiDialog-container': {
      '.MuiDialog-paper': {
        borderRadius: theme.spacing(0),
      },
    },

    '&.login-modal-dialog, &.register-modal-dialog': {
      '.MuiDialog-container': {
        '.MuiDialog-paper': {
          // height: 'unset',
          maxHeight: 'unset',

          '.dialog-auth-bg-img': {
            maxWidth: theme.spacing(15),
            gap: theme.spacing(1.5),
            padding: theme.spacing(2, 1.25),

            '.bi-logo': {
              maxWidth: theme.spacing(10),
            },

            '.auth-img-text': {
              fontSize: theme.spacing(0.875),
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '&.login-modal-dialog, &.register-modal-dialog': {
      '.MuiDialog-container': {
        '.MuiDialog-paper': {
          '.dialog-auth-bg-img': {
            display: 'none',
          },
        },
      },
    },
  },
}));

export default ModalDialog;
