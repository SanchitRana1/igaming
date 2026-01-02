import { Box, styled } from '@mui/material';

const InputFieldBoxWrapper = styled(Box)(({ noMargin, theme }) => ({
  '&.custom-input-field-box': {
    ...(noMargin ? { marginBottom: theme.spacing(0) } : { marginBottom: theme.spacing(1.5) }),
    // marginBottom: theme.spacing(1.5),

    // LABEL STYLE
    '.input-label-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 700,
      lineHeight: 1.4,
      display: 'flex',
      justifyContent: 'space-between',
      gap: theme.spacing(0.5),
      marginBottom: theme.spacing(0.25),

      '.required-text': {
        color: theme.palette.danger.main,
        fontSize: '120%',
        fontWeight: 700,
        lineHeight: 1,
        marginLeft: theme.spacing(-0.25),
        marginRight: 'auto',
      },

      '.input-sub-label-text': {
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        marginLeft: 'auto',

        '&.white-text': {
          color: theme.palette.white.main,
        },

        '.highlight-text': {
          color: theme.palette.success.light,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
        },
      },
    },

    // INPUT & SELECT STYLE
    '.MuiFormControl-root.custom-text-field': {
      minWidth: 'unset',

      '.MuiInputBase-root': {
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        overflow: 'hidden',
        padding: theme.spacing(0),
        transition: '200ms all ease-in-out',

        '.MuiInputBase-input': {
          minHeight: theme.spacing(2.5),
          boxSizing: 'border-box',
          fontSize: 'inherit',
          fontWeight: 'inherit',
          lineHeight: 'inherit',
          padding: theme.spacing(0.5, 0.75),
          transition: '200ms all ease-in-out',

          '&:not(textarea)': {
            height: 'unset !important',
          },

          '&.MuiSelect-select': {
            display: 'flex',
            alignItems: 'center',
          },

          '&::placeholder': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: 'inherit',
            fontWeight: 'inherit',
            lineHeight: 'inherit',
            opacity: 1,
            transition: '200ms all ease-in-out',
          },

          '&::-ms-input-placeholder': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: 'inherit',
            fontWeight: 'inherit',
            lineHeight: 'inherit',
            opacity: 1,
            transition: '200ms all ease-in-out',
          },

          '&:-webkit-autofill': {
            boxShadow: '0 0 100px 100px transparent inset',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: theme.palette.white.main,
          },

          '&:-webkit-autofill:hover, &:-webkit-autofill:active': {
            boxShadow: '0 0 100px 100px transparent inset',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: theme.palette.white.main,
          },

          '&:-webkit-autofill:focus': {
            boxShadow: '0 0 100px 100px transparent inset',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: theme.palette.white.main,
          },
        },

        '.MuiOutlinedInput-notchedOutline': {
          borderWidth: '1px',
          borderColor: theme.palette.tertiary.main,
          transition: '200ms all ease-in-out',
        },

        '.MuiInputAdornment-root': {
          '--icon-btn-color': `rgba(${theme.palette.brightGray.mainOpacity}, 0.5) !important`,
          height: '100%',
          maxHeight: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: theme.spacing(0),

          '.icon-box': {
            backgroundColor: 'transparent !important',
            width: `${theme.spacing(2.5)} !important`,
            minWidth: `${theme.spacing(2.5)} !important`,
            height: `${theme.spacing(2.5)} !important`,
            border: `${theme.spacing(0)} !important`,
            borderRadius: `${theme.spacing(0)} !important`,
            color: 'var(--icon-btn-color) !important',
            textDecoration: 'none !important',
            display: 'flex !important',
            justifyContent: 'center !important',
            alignItems: 'center !important',
            cursor: 'pointer !important',
            padding: `${theme.spacing(0.625)} !important`,
            margin: `${theme.spacing(0)} !important`,
            position: 'relative !important',
            transition: '200ms all ease-in-out !important',

            'svg, img': {
              width: `${theme.spacing(1.125)} !important`,
              height: `${theme.spacing(1.125)} !important`,
              fill: 'var(--icon-btn-color) !important',
              transition: '200ms all ease-in-out !important',
            },
          },

          '.MuiButtonBase-root': {
            margin: `${theme.spacing(0)} !important`,

            svg: {
              fill: 'var(--icon-btn-color) !important',
            },
          },

          '.MuiTypography-root': {
            width: 'unset',
            minWidth: theme.spacing(2.5),
            height: theme.spacing(2.5),
            color: 'var(--icon-btn-color) !important',
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: theme.spacing(0.5),
          },

          '&.MuiInputAdornment-positionStart': {
            '.MuiButtonBase-root': {
              borderRadius: `${theme.spacing(0.25, 0, 0, 0.25)} !important`,
            },

            '.MuiTypography-root': {
              borderRadius: `${theme.spacing(0.25, 0, 0, 0.25)} !important`,
            },
          },

          '&.MuiInputAdornment-positionEnd': {
            '.MuiButtonBase-root': {
              borderRadius: `${theme.spacing(0, 0.25, 0.25, 0)} !important`,
            },

            '.MuiTypography-root': {
              borderRadius: `${theme.spacing(0, 0.25, 0.25, 0)} !important`,
            },
          },
        },

        '.MuiSelect-icon, .MuiAutocomplete-endAdornment .MuiAutocomplete-popupIndicator .MuiSvgIcon-root': {
          fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        },

        '&:hover': {
          backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25)`,

          '.MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.primary.main,
          },
        },

        '&.Mui-focused': {
          backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25)`,

          '.MuiInputBase-input': {
            '&::placeholder': {
              color: theme.palette.white.main,
            },

            '&::-ms-input-placeholder': {
              color: theme.palette.white.main,
            },
          },

          '.MuiInputAdornment-root': {
            '--icon-btn-color': `${theme.palette.white.main} !important`,
          },

          '.MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.secondary.main,
          },
        },

        '&.MuiInputBase-adornedStart': {
          '.MuiInputBase-input': {
            paddingLeft: theme.spacing(0),
          },
        },

        '&.MuiInputBase-adornedEnd': {
          '.MuiInputBase-input': {
            paddingRight: theme.spacing(0),
          },

          '.MuiAutocomplete-popupIndicator': {
            borderRadius: theme.spacing(0.25),
          },
        },
      },
    },

    // DATE PICKER STYLE
    '.MuiStack-root': {
      overflow: 'unset',
      padding: theme.spacing(0),

      '.MuiFormControl-root.custom-date-field': {
        width: '100%',

        '.MuiInputBase-root': {
          '.MuiInputAdornment-root': {
            '--icon-btn-color': `rgba(${theme.palette.brightGray.mainOpacity}, 0.5) !important`,

            '.MuiIconButton-root': {
              backgroundColor: 'transparent !important',
              width: `${theme.spacing(2.5)} !important`,
              minWidth: `${theme.spacing(2.5)} !important`,
              height: `${theme.spacing(2.5)} !important`,
              border: `${theme.spacing(0)} !important`,
              borderRadius: `${theme.spacing(0)} !important`,
              color: 'var(--icon-btn-color) !important',
              textDecoration: 'none !important',
              display: 'flex !important',
              justifyContent: 'center !important',
              alignItems: 'center !important',
              cursor: 'pointer !important',
              padding: `${theme.spacing(0.625)} !important`,
              margin: `${theme.spacing(0)} !important`,
              position: 'relative !important',
              transition: '200ms all ease-in-out !important',

              'svg, img': {
                width: `${theme.spacing(1.125)} !important`,
                height: `${theme.spacing(1.125)} !important`,
                fill: 'var(--icon-btn-color) !important',
              },

              '&:hover': {
                backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2)`,
              },

              // '&:hover:not(:disabled)': {
              //   transform: 'scale(0.95) !important',
              // },

              '&:active:not(:disabled)': {
                transform: 'scale(0.9) !important',
              },

              '&:disabled': {
                opacity: '0.5 !important',
                cursor: 'not-allowed !important',
                pointerEvents: 'all !important',
              },
            },
          },
        },
      },
    },

    // AUTOCOMPLETE DROPDOWN STYLE
    '.MuiPopper-root.MuiAutocomplete-popper': {
      '.MuiAutocomplete-paper': {
        backgroundColor: theme.palette.oxfordBlue.main,
        border: `1px solid ${theme.palette.policeBlue.main}`,
        borderRadius: theme.spacing(0.5),

        '.MuiAutocomplete-listbox, .MuiAutocomplete-noOptions': {
          backgroundColor: 'inherit',
          borderRadius: 'inherit',
          padding: theme.spacing(0.5, 0),

          '.MuiAutocomplete-option': {
            fontFamily: "'Lexend', serif",
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            lineHeight: 1.4,
            padding: theme.spacing(0.5, 1),
            position: 'relative',
            transition: '200ms all ease-in-out',

            '&:hover': {
              backgroundColor: `rgba(${theme.palette.indigoRainbow.mainOpacity}, 0.5)`,
            },

            '&.active, &.Mui-selected, &.Mui-focused': {
              backgroundColor: theme.palette.indigoRainbow.main,

              '&::before': {
                content: "''",
                width: theme.spacing(0.125),
                height: '100%',
                backgroundColor: theme.palette.primary.main,
                position: 'absolute',
                top: theme.spacing(0),
                left: theme.spacing(0),
              },
            },
          },
        },

        '.MuiAutocomplete-noOptions': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          padding: theme.spacing(0.875, 1),
        },
      },
    },

    // CHECKBOX STYLE
    '.MuiFormControlLabel-root.custom-checkbox-field': {
      display: 'flex',

      '.MuiCheckbox-root': {
        color: theme.palette.white.main,
        padding: theme.spacing(0.5),
        transition: '200ms all ease-in-out',

        svg: {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
        },

        '&:hover': {
          backgroundColor: `rgba(${theme.palette.white.mainOpacity}, 0.2)`,
        },

        '&.Mui-checked': {
          color: theme.palette.secondary.main,
        },
      },

      '.MuiFormControlLabel-label': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
      },

      '&.MuiFormControlLabel-labelPlacementStart': {
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        flexDirection: 'row-reverse',

        '.MuiCheckbox-root': {
          marginTop: theme.spacing(-0.5),
        },
      },

      '&.MuiFormControlLabel-labelPlacementEnd': {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'row',

        '.MuiCheckbox-root': {
          marginTop: theme.spacing(-0.5),
        },
      },

      '&.MuiFormControlLabel-labelPlacementTop': {
        justifyContent: 'flex-end',
        alignItems: 'center',
        flexDirection: 'column-reverse',
      },

      '&.MuiFormControlLabel-labelPlacementBottom': {
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexDirection: 'column',
      },

      '.text-btn': {
        color: `${theme.palette.secondary.main} !important`,
      },
    },

    // SWITCH STYLE
    '.MuiFormControlLabel-root.custom-switch-field': {
      display: 'flex',

      '.MuiFormControlLabel-label': {
        color: theme.palette.secondary.main,
        // fontSize: theme.spacing(0.875),
        fontSize: noMargin ? theme.spacing(0.675) : theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
      },

      '.MuiSwitch-root': {
        '.MuiSwitch-switchBase': {
          color: theme.palette.white.main,

          '&.Mui-checked': {
            color: theme.palette.secondary.main,

            '&+.MuiSwitch-track': {
              backgroundColor: theme.palette.secondary.main,
            },
          },
        },
      },
    },

    // HELPER & ERROR STYLE
    '.MuiFormHelperText-root, .helper-text': {
      color: theme.palette.coolGrey.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 500,
      lineHeight: 1.4,
      display: 'block',
      margin: theme.spacing(0.25, 0, 0),

      '&.Mui-error': {
        color: theme.palette.danger.main,
      },
    },
  },
}));

export default InputFieldBoxWrapper;
