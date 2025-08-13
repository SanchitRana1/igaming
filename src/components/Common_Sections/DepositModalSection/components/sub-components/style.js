import { Box, styled } from '@mui/material';

const CommonStyleWrapper = styled(Box)(({ theme }) => ({
  '.text-box-wrap': {
    margin: theme.spacing(1, 0),

    '.text-box': {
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
    },
  },

  '.multi-currencies-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.5),
    overflowX: 'auto',
    overflowY: 'hidden',
    marginBottom: theme.spacing(1),

    '.MuiChip-root': {
      cursor: 'pointer',
    },

    '.more-currencies-chip': {
      '.img-box': {
        width: 'unset',

        img: {
          marginLeft: theme.spacing(0),
          position: 'relative',

          '&:not(:last-child)': {
            marginRight: theme.spacing(0.25),
          },

          '&:nth-child(1)': {
            zIndex: 4,
          },

          '&:nth-child(2)': {
            zIndex: 3,
          },

          '&:nth-child(3)': {
            zIndex: 2,
          },

          '&:nth-child(4)': {
            zIndex: 1,
          },
        },
      },

      '.MuiChip-label': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        'svg.dropdown-icon': {
          width: theme.spacing(0.625),
          height: theme.spacing(0.625),
          fill: theme.palette.coolGrey.main,
          marginLeft: theme.spacing(0.625),
          transition: '200ms all ease-in-out',
        },
      },
    },
  },

  '.add-currency-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.25),

    '.add-currency-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.3,
    },

    '.add-new-currency-dropdown-box': {
      '.text-btn': {
        color: `${theme.palette.secondary.main} !important`,

        '.MuiButton-icon': {
          display: 'none !important',
        },

        '&:hover:not(:disabled), &.active:not(:disabled)': {
          transform: 'scale(1) !important',
        },
      },
    },
  },

  '.currency-dropdown-box, .network-dropdown-box, .bonus-dropdown-box, .accordion-box': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',

    '.withdraw-label-text-wrap': {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.5),
      marginTop: theme.spacing(0.25),

      '.withdraw-label-text-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.25),
      },

      '.withdraw-label-text-box-inner': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(0.5),
      },
      '.highlight, .highlight-danger, .highlight-success, .highlight-warning': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.2,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(0.375),
      },
      img: {
        width: theme.spacing(0.875),
        minWidth: theme.spacing(0.875),
        height: theme.spacing(0.875),
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },

    '.label-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 600,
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
  },

  '.dropdown-btn:not(.text-btn)': {
    width: '100% !important',
    backgroundColor: `${theme.palette.tertiary.main} !important`,
    borderRadius: `${theme.spacing(0.25)} !important`,
    color: `${theme.palette.white.main} !important`,
    fontSize: `${theme.spacing(0.875)} !important`,
    fontWeight: '400 !important',
    lineHeight: '1.4 !important',
    justifyContent: 'flex-start !important',
    gap: `${theme.spacing(0.5)} !important`,
    padding: `${theme.spacing(0.5, 0.75)} !important`,

    '.btn-inner-box': {
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      overflow: 'hidden',
    },

    img: {
      width: theme.spacing(1.125),
      minWidth: theme.spacing(1.125),
      height: theme.spacing(1.125),
      objectFit: 'contain',
      objectPosition: 'center',
    },

    '.btn-text, .MuiTypography-root': {
      minWidth: 'unset !important',
      height: 'unset !important',
      color: `${theme.palette.white.main} !important`,
      fontSize: `${theme.spacing(0.875)} !important`,
      fontWeight: '400 !important',
      lineHeight: '1.4 !important',
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      overflow: 'hidden',
      padding: `${theme.spacing(0)} !important`,
    },

    '.MuiButton-endIcon': {
      marginLeft: 'auto !important',

      '.dropdown-icon': {
        width: `${theme.spacing(0.5)} !important`,
        height: `${theme.spacing(0.5)} !important`,
        fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      },
    },

    '&:hover:not(:disabled)': {
      backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25) !important`,
      borderColor: `${theme.palette.primary.main} !important`,
      transform: 'scale(1) !important',
    },

    '&.active:not(:disabled)': {
      backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25) !important`,
      borderColor: `${theme.palette.secondary.main} !important`,
      transform: 'scale(1) !important',
    },
  },

  '.MuiAccordion-root.accordion': {
    marginTop: theme.spacing(0),

    '&:not(:last-child)': {
      marginBottom: theme.spacing(0.5),
    },

    '.accordion-body': {
      padding: theme.spacing(0.5),
    },
  },

  '.qr-code-box': {
    width: '100%',
    maxWidth: theme.spacing(10),
    backgroundColor: theme.palette.white.main,
    borderRadius: theme.spacing(0.5),
    aspectRatio: '1/1',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(0.5),
    margin: 'auto',

    svg: {
      width: '100%',
      height: '100%',
    },
  },

  '.deposit-address-box': {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',

    '.label-text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
      marginBottom: theme.spacing(0.25),
    },

    '.address-text': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.25),
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.6,
      wordBreak: 'break-all',
      padding: theme.spacing(0.5, 0.75),
      marginBottom: theme.spacing(0.5),
    },

    button: {
      marginTop: 'auto',
    },
  },

  '.note-text-box': {
    width: '100%',
    backgroundColor: `rgba(${theme.palette.info.lightOpacity}, 0.35)`,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: theme.spacing(0.75),
    padding: theme.spacing(0.75),

    img: {
      width: theme.spacing(2.5),
      minWidth: theme.spacing(2.5),
      height: theme.spacing(2.5),
      objectFit: 'contain',
      objectPosition: 'center',
    },

    svg: {
      width: theme.spacing(1.25),
      minWidth: theme.spacing(1.25),
      height: theme.spacing(1.25),
      fill: theme.palette.info.light,
    },

    '.text': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.3,

      span: {
        color: theme.palette.info.light,
        fontWeight: 500,
        lineHeight: 1.2,
      },
    },
    '.bold': {
      fontWeight: 600,
    },

    '&.danger-box': {
      backgroundColor: `rgba(${theme.palette.danger.lightOpacity}, 0.35)`,

      svg: {
        fill: theme.palette.danger.light,
      },

      '.text': {
        span: {
          color: theme.palette.danger.light,
        },
      },
    },

    '&.success-box': {
      backgroundColor: `rgba(${theme.palette.success.lightOpacity}, 0.35)`,

      svg: {
        fill: theme.palette.success.light,
      },

      '.text': {
        span: {
          color: theme.palette.success.light,
        },
      },
    },

    '&.warning-box': {
      backgroundColor: `rgba(${theme.palette.warning.lightOpacity}, 0.35)`,

      svg: {
        fill: theme.palette.warning.light,
      },

      '.text': {
        span: {
          color: theme.palette.warning.light,
        },
      },
    },
  },

  '.custom-input-field-box': {
    marginBottom: `${theme.spacing(0)} !important`,

    '.MuiFormControl-root.custom-text-field': {
      '.MuiInputBase-root': {
        '.MuiInputAdornment-root.MuiInputAdornment-positionEnd': {
          '.dropdown-btn': {
            maxWidth: `${theme.spacing(8)} !important`,
            minHeight: `${theme.spacing(2.25)} !important`,
            backgroundColor: `${theme.palette.oxfordBlue.main} !important`,
            borderRadius: `${theme.spacing(0.25)} !important`,
            padding: `${theme.spacing(0.375, 0.75)} !important`,
            marginRight: `${theme.spacing(0.125)} !important`,

            '&:hover:not(:disabled)': {
              backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.25) !important`,
              borderColor: `${theme.palette.primary.main} !important`,
            },

            '&.active:not(:disabled)': {
              backgroundColor: `rgba(${theme.palette.secondary.mainOpacity}, 0.25) !important`,
              borderColor: `${theme.palette.secondary.main} !important`,
            },
          },
        },
      },
    },
  },

  '.currency-amount-btn-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(0.25),
    marginTop: theme.spacing(0.25),
  },

  // '.currency-amount-text-wrap': {
  //   width: '100%',
  //   backgroundColor: theme.palette.oxfordBlue.main,
  //   borderRadius: theme.spacing(0.25),
  //   display: 'flex',
  //   flexDirection: 'column',
  //   gap: theme.spacing(0.5),
  //   padding: theme.spacing(1),
  //   marginTop: theme.spacing(0.25),

  //   '.currency-amount-text-box': {
  //     width: '100%',
  //     display: 'flex',
  //     flexDirection: 'column',
  //     gap: theme.spacing(0.25),

  //     '&:not(:last-child)': {
  //       borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
  //       paddingBottom: theme.spacing(0.5),
  //     },
  //   },

  //   '.currency-amount-text-box-inner': {
  //     width: '100%',
  //     display: 'flex',
  //     justifyContent: 'space-between',
  //     gap: theme.spacing(0.5),
  //   },

  //   '.MuiTypography-root': {
  //     fontSize: theme.spacing(0.875),
  //     fontWeight: 400,
  //     lineHeight: 1.2,
  //     display: 'flex',
  //     justifyContent: 'center',
  //     alignItems: 'center',
  //     gap: theme.spacing(0.375),
  //   },

  //   '.sub-label-text': {
  //     color: theme.palette.coolGrey.main,
  //   },

  //   '.highlight': {
  //     color: theme.palette.white.main,
  //   },

  //   '.highlight-danger': {
  //     color: theme.palette.danger.light,
  //   },

  //   '.highlight-success': {
  //     color: theme.palette.success.light,
  //   },

  //   '.highlight-warning': {
  //     color: theme.palette.warning.light,
  //   },

  //   img: {
  //     width: theme.spacing(0.875),
  //     minWidth: theme.spacing(0.875),
  //     height: theme.spacing(0.875),
  //     objectFit: 'contain',
  //     objectPosition: 'center',
  //   },
  // },

  '.currency-amount-text-wrap': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1),
    marginTop: theme.spacing(0.25),

    '.currency-amount-text-box': {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.25),
    },

    '.currency-amount-text-box-inner': {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing(0.5),
    },

    '.MuiTypography-root': {
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.2,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.375),
    },

    '.sub-label-text': {
      color: theme.palette.coolGrey.main,
    },

    '.highlight, .highlight-danger, .highlight-success, .highlight-warning': {
      color: theme.palette.white.main,
    },

    img: {
      width: theme.spacing(0.875),
      minWidth: theme.spacing(0.875),
      height: theme.spacing(0.875),
      objectFit: 'contain',
      objectPosition: 'center',
    },
  },

  '.withdraw-amount-text-wrap': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1),
    marginTop: theme.spacing(0.25),

    '.withdraw-amount-text-box': {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.5),
    },

    '.withdraw-amount-text-box-inner': {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing(0.5),
    },

    '.MuiTypography-root': {
      fontSize: theme.spacing(0.875),
      fontWeight: 500,
      lineHeight: 1.2,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: theme.spacing(0.375),
    },

    '.label-text': {
      color: theme.palette.coolGrey.main,
    },

    '.text': {
      color: theme.palette.white.main,
    },
  },

  '.card-deposit-method': {
    width: '100%',
    backgroundColor: theme.palette.cetaceanBlue.main,
    borderRadius: theme.spacing(0.5),
    overflow: 'hidden',
    cursor: 'pointer',
    padding: theme.spacing(0.5),
    position: 'relative',

    '.img-box': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(0.375),
      aspectRatio: '3/1',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing(0.75),
      marginBottom: theme.spacing(0.5),

      img: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },

    '.text-box': {
      '.method-name': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
        marginBottom: theme.spacing(0.125),
      },

      '.amount-range, .eta-text': {
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1.4,
        marginBottom: theme.spacing(0.125),
      },

      '.eta-text': {
        marginBottom: theme.spacing(0),
      },
    },

    '.card-label': {
      maxWidth: '100%',
      background: `linear-gradient(to bottom left, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
      borderRadius: theme.spacing(0.5, 0, 0.5, 0),
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 500,
      lineHeight: 1.4,
      whiteSpace: 'nowrap',
      textOverflow: 'ellipsis',
      overflow: 'hidden',
      padding: theme.spacing(0.125, 0.5),
      position: 'absolute',
      top: theme.spacing(0),
      left: theme.spacing(0),
    },
  },

  '.MuiTypography-root.chip-label': {
    width: 'fit-content',
    minHeight: theme.spacing(1.25),
    backgroundColor: theme.palette.oxfordBlue.main,
    borderRadius: theme.spacing(1.25),
    color: theme.palette.white.main,
    fontSize: theme.spacing(0.625),
    fontWeight: 500,
    lineHeight: 1.2,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    padding: theme.spacing(0.25, 0.5),

    '&.text-danger': {
      color: theme.palette.danger.light,
    },

    '&.text-success': {
      color: theme.palette.success.light,
    },

    '&.text-warning': {
      color: theme.palette.warning.light,
    },
  },
}));

const BuyCryptoWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const DepositWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const WithdrawWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const TipWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),
}));

const VerificationWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0),

  '.text-box-wrap': {
    marginTop: theme.spacing(0),
  },

  '.MuiAccordion-root.accordion': {
    '.accordion-header': {
      '.MuiAccordionSummary-content': {
        '.title-text': {
          display: 'flex',
          alignItems: 'baseline',
          gap: theme.spacing(0.5),
        },
      },
    },

    '.accordion-body': {
      padding: theme.spacing(0.75),
    },
  },
}));

export { CommonStyleWrapper, BuyCryptoWrapper, DepositWrapper, WithdrawWrapper, TipWrapper, VerificationWrapper };
