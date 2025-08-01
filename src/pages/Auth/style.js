import { Box, styled } from '@mui/material';

const AuthFormWrapper = styled(Box)(({ theme }) => ({
  '.auth-form-box': {
    '.text-box': {
      margin: theme.spacing(0.75, 0),
    },

    '.title-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.25),
      fontWeight: 700,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.25),
    },

    '.para-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,

      '&.para-text-grey': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
      },

      '&:not(:last-child)': {
        marginBottom: theme.spacing(1),
      },
    },

    '.btn-box': {
      margin: `${theme.spacing(1.5)} auto`,
    },

    '.or-text-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.75),
      overflow: 'hidden',
      margin: `${theme.spacing(1.5)} auto`,

      '.text': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
        whiteSpace: 'nowrap',
      },

      '.MuiDivider-root': {
        width: '100%',
        borderColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
      },
    },

    '.form-switch-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: theme.spacing(0.5),

      '.label-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
        padding: `${theme.spacing(1.125, 0)} auto !important`,
      },

      '.base-btn': {
        textTransform: 'none !important',
      },
    },

    '.form-stepper-box': {
      width: '100%',
      minHeight: theme.spacing(1.625),
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      margin: `${theme.spacing(0.5)} auto`,

      '.text-btn': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,

        svg: {
          fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,
        },
      },
    },

    '.form-stepper-progress-bar-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      '.MuiLinearProgress-root': {
        width: '100%',
        height: theme.spacing(0.5),
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.5),

        '.MuiLinearProgress-bar': {
          backgroundColor: theme.palette.secondary.main,
        },
      },
    },

    '.MuiFormControlLabel-root.custom-checkbox-field': {
      '.MuiCheckbox-root, .MuiFormControlLabel-label': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75) !important`,
      },
      '.MuiCheckbox-root.Mui-checked': {
        color: `theme.palette.secondary.main !important`,
      },
    },
  },

  '.auth-welcome-box': {
    '.text-box': {
      textAlign: 'center',
    },

    '.brand-logo-wrap': {
      width: '100%',
      backgroundImage: 'url("../../../public/assets/images/stock-images/welcome-modal-bg-img.webp")',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: theme.spacing(0.75),
      aspectRatio: '504/165',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing(1.25),
      margin: theme.spacing(1, 0),

      '.brand-logo-box': {
        width: '100%',
        maxWidth: theme.spacing(9),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        img: {
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
        },
      },
    },

    '.MuiAccordion-root.accordion': {
      '.accordion-header': {
        '.MuiAccordionSummary-content': {
          '.title-text': {
            marginBottom: theme.spacing(0),
          },
        },
      },

      '.accordion-body': {
        backgroundColor: theme.palette.cetaceanBlue.main,
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,

        '.text-box': {
          '&:last-of-type': {
            marginBottom: theme.spacing(-1),
          },

          '.heading-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            marginBottom: theme.spacing(0.125),
          },

          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,

            '&:last-of-type': {
              marginBottom: theme.spacing(1),
            },
          },
        },
      },
    },

    '.welcome-social-box': {
      width: '100%',
      maxWidth: theme.spacing(17.25),
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      margin: `${theme.spacing(1.5)} auto ${theme.spacing(0)}`,
    },
  },

  '.social-auth-buttons-box': {
    margin: `${theme.spacing(1.5)} auto`,

    '.base-btn': {
      minHeight: `${theme.spacing(3.5)} !important`,
      borderRadius: `${theme.spacing(0.5)} !important`,
      justifyContent: 'flex-start !important',
      gap: `${theme.spacing(0.75)} !important`,
      padding: `${theme.spacing(1)} !important`,

      '.MuiButton-icon': {
        margin: `${theme.spacing(0)} !important`,

        'svg, img': {
          width: `${theme.spacing(1.5)} !important`,
          height: `${theme.spacing(1.5)} !important`,
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.auth-welcome-box': {
      '.welcome-social-box': {
        justifyContent: 'space-evenly',
      },
    },
  },
}));

export default AuthFormWrapper;
