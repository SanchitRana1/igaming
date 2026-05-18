import { Box, styled } from '@mui/material';

const AuthFormWrapper = styled(Box)(({ theme }) => ({
  '.auth-form-box': {
    '.verify-mail-centered': {
      width: '100%',
      height: '100%',
      minHeight: theme.spacing(40),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      flexDirection: 'column',

      '.verify-mail-bg': {
        background: 'rgba(255, 255, 255, 0.15)', // subtle white tint instead of dark
        backdropFilter: 'blur(6px)', // gives a soft glassy look
        borderRadius: theme.spacing(2),
        padding: theme.spacing(2, 1.25),
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
      },

      '.verify-mail-text': {
        // fontSize: theme.spacing(2.5),
        fontWeight: 500,
        lineHeight: 1.4,
        // letterSpacing: '1px',
        textTransform: 'uppercase',
        color: '#ffffffff',
        background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.main})`,
        WebkitBackgroundClip: 'text',
        // WebkitTextFillColor: 'transparent',
        display: 'inline-block',
      },
    },

    '.custom-input-field-box': {
      marginBottom: theme.spacing(1),
    },

    '.text-box': {
      margin: theme.spacing(0.75, 0),
    },

    '.title-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.25),
      fontWeight: 600,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.5),
    },

    '.para-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,

      '&.para-text-grey': {
        color: theme.palette.coolGrey.main,
      },

      '&:not(:last-child)': {
        marginBottom: theme.spacing(1),
      },
    },

    '.btn-box': {
      margin: `${theme.spacing(0)} auto ${theme.spacing(1)} `,
    },

    '.or-text-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.75),
      overflow: 'hidden',
      margin: `${theme.spacing(1)} auto`,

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
      marginBottom: theme.spacing(1),

      button: {
        width: '100%',
        borderBottom: `2px solid rgba(${theme.palette.white.mainOpacity}, 0.2)`,
        borderRadius: theme.spacing(0),
        color: `rgba(${theme.palette.white.mainOpacity}, 0.5)`,
        fontSize: theme.spacing(1),
        fontWeight: '700',
        lineHeight: 1.5,
        textTransform: 'capitalize',
        padding: theme.spacing(0.5),

        '&.active': {
          borderColor: theme.palette.primary.main,
          color: theme.palette.white.main,
        },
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

    '.MuiAccordion-root.referral-code-accordion': {
      borderTop: `1px solid ${theme.palette.tertiary.main}`,
      borderBottom: `1px solid ${theme.palette.tertiary.main}`,
      borderRadius: `${theme.spacing(0)} !important`,
      margin: theme.spacing(0, 0, 1),

      '.accordion-header': {
        minHeight: theme.spacing(2.5),
        backgroundColor: 'transparent',
        padding: theme.spacing(0.5, 0),

        '.MuiAccordionSummary-content': {
          '.title-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 700,
            lineHeight: 1.4,
            marginBottom: theme.spacing(0),
          },
        },
      },

      '.accordion-body': {
        borderTop: theme.spacing(0),
        padding: theme.spacing(0, 0, 0.5, 0),

        '.custom-input-field-box': {
          marginBottom: theme.spacing(0),
        },
      },
    },

    '.otp-input-box': {
      marginBottom: theme.spacing(1.75),

      '.pincode-input-container': {
        width: '100%',
        maxWidth: theme.spacing(24.375),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(0)} auto`,

        '.pincode-input-text': {
          width: '100% !important',
          maxWidth: `${theme.spacing(2.5)} !important`,
          height: 'unset !important',
          minHeight: `${theme.spacing(2.5)} !important`,
          backgroundColor: `${theme.palette.tertiary.main} !important`,
          border: `1px solid ${theme.palette.tertiary.main} !important`,
          borderRadius: `${theme.spacing(0.25)} !important`,
          boxSizing: 'border-box !important',
          color: `${theme.palette.white.main} !important`,
          fontSize: `${theme.spacing(0.875)} !important`,
          fontWeight: '400 !important',
          lineHeight: '1.4 !important',
          overflow: 'hidden !important',
          padding: `${theme.spacing(0.5, 0.75)} !important`,
          transition: '200ms all ease-in-out !important',

          '&:hover': {
            backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25) !important`,
            borderColor: `${theme.palette.primary.main} !important`,
          },

          '&:focus': {
            backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25) !important`,
            borderColor: `${theme.palette.secondary.main} !important`,
          },
        },
      },
    },

    '&.auth-otp-form-box': {
      '.text-box': {
        textAlign: 'center',
        padding: theme.spacing(1, 0),
        marginTop: theme.spacing(0),
      },

      '.otp-banner-wrap': {
        width: '100%',
        backgroundImage: 'url("/assets/images/stock-images/pin-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.75),
        aspectRatio: '560/185',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing(1.25),
        margin: theme.spacing(0, 0, 1),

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

      '.form-switch-box': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: theme.spacing(0.5),

        '.label-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          textAlign: 'center',
          padding: `${theme.spacing(1.125)} auto ${theme.spacing(0)} !important`,
        },

        button: {
          width: 'fit-content !important',
        },

        svg: {
          width: theme.spacing(0.875),
          height: theme.spacing(0.875),
          fill: theme.palette.coolGrey.main,
          marginRight: theme.spacing(0.375),
        },

        '&:has(svg)': {
          display: 'flex',
        },
      },
    },
    '.pwa-media-box': {
      width: '100%',
      height: '180px',
      background: '#000',
      borderRadius: theme.spacing(2),
      border: '1px solid rgba(255,255,255,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: `${theme.spacing(3.125)} 0`, // 25px
    },

    '.play-btn': {
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.15)',
      border: 'none',
      fontSize: '20px',
      color: '#fff',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },

  '.waiting-list-register-form-box': {
    '.heading-box': {
      width: '100%',
      margin: theme.spacing(1.25, 0),

      '.label-box': {
        display: 'flex',
        width: '100%',
        gap: theme.spacing(0.3),
      },
      '.label-text': {
        width: 'fit-content',
        backgroundColor: theme.palette.primary.main,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 600,
        lineHeight: 1.5,
        padding: theme.spacing(0.375, 0.75),
        marginBottom: theme.spacing(0.5),
      },
      '.label-text-green': {
        width: 'fit-content',
        backgroundColor: theme.palette.secondary.main,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.black.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 600,
        lineHeight: 1.5,
        padding: theme.spacing(0.375, 0.75),
        marginBottom: theme.spacing(0.5),
      },

      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1.25),
        fontWeight: 700,
        lineHeight: 1.5,
      },

      '.sub-heading-text': {
        color: theme.palette.secondary.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1.5,
      },
    },
    '.footer-box': {
      display: 'flex',
      textAlign: 'center',
      alignItems: 'center',
      '.sub-heading-text': {
        textTransform: 'uppercase',
        width: '100%',
        color: theme.palette.secondary.main,
        fontSize: theme.spacing(1.25),
        fontWeight: 500,
        lineHeight: 1.5,
      },
    },
  },

  '.waiting-list-joined-box': {
    '.heading-box': {
      width: '100%',
      margin: theme.spacing(1.25, 0),

      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1.25),
        fontWeight: 700,
        lineHeight: 1.5,
        textAlign: 'center',
        marginBottom: theme.spacing(0.5),
      },

      '.sub-heading-text': {
        color: theme.palette.secondary.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1.5,
        textAlign: 'center',
      },

      '.referral-sub-heading-text': {
        color: theme.palette.secondary.main,
        fontSize: theme.spacing(0.8),
        fontWeight: 500,
        lineHeight: 1.5,
        // textAlign: 'center',
      },
    },

    '.waiting-list-numbers-wrap': {
      width: '100%',
      maxWidth: theme.spacing(27.625),
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.25),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: theme.spacing(1, 0),
      margin: `${theme.spacing(2.625)} auto ${theme.spacing(4)}`,

      '.waiting-list-numbers-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.625),
        padding: theme.spacing(0.313, 1),

        '.number-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.5,
          textAlign: 'center',
        },

        '.number-name-text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.5,
          textAlign: 'center',
        },
      },
    },

    '.waiting-list-social-box': {
      width: '100%',
      maxWidth: theme.spacing(17.25),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      margin: `${theme.spacing(1.5)} auto ${theme.spacing(0)}`,

      '.icon-default-btn': {
        svg: {
          fill: `${theme.palette.secondary.main} !important`,
        },
      },
    },
  },

  '.auth-welcome-box': {
    '.text-box': {
      textAlign: 'center',
      marginTop: theme.spacing(0),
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
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      margin: `${theme.spacing(1.5)} auto ${theme.spacing(0)}`,
    },
  },

  '.social-auth-buttons-box': {
    margin: `${theme.spacing(1)} auto`,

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
