import { Box, styled } from '@mui/material';

const HeaderWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: '100%',
  height: theme.layoutComponent.headerHeight,
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `0 1px ${theme.palette.policeBlue.main}`,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  zIndex: 50,
  paddingLeft: theme.layoutComponent.sideNavBarWidth,
  position: 'fixed',
  top: theme.spacing(0),
  left: theme.spacing(0),
  transition: '500ms all ease-in-out',

  '&.sidenavbar-open': {
    paddingLeft: theme.layoutComponent.sideNavBarWidthExpand,
    // transition: '500ms all ease-in-out',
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
      minWidth: theme.spacing(3.875),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      cursor: 'pointer',
      touchAction: 'manipulation',
      WebkitTapHighlightColor: 'transparent',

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

    '.header-btn-box': {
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
        position: 'relative',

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

        '.profile-dropdown-progress-box': {
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',

          '.circle-progress-wrap': {
            width: '100% !important',
            height: '100% !important',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',

            '.circle-progress-box': {
              width: '100% !important',
              height: '100% !important',

              '&.progress-animate': {
                animation: 'shrinkGrow 1.25s ease-in-out infinite',

                '@keyframes shrinkGrow': {
                  '0%': {
                    transform: 'scale(1.1)',
                  },

                  '50%': {
                    transform: 'scale(0.9)',
                  },

                  '100%': {
                    transform: 'scale(1.1)',
                  },
                },
              },

              '.MuiCircularProgress-root': {
                width: '100% !important',
                height: '100% !important',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                '.MuiCircularProgress-svg': {
                  width: '100% !important',
                  height: '100% !important',
                  // color: `${theme.palette.caribbeanGreen.main} !important`,
                  color: `${theme.palette.secondary.main} !important`,

                  '.MuiCircularProgress-circle': {
                    strokeWidth: '4px',
                    color: 'inherit',
                  },
                },
              },
            },
          },

          '.MuiAvatar-root': {
            width: 'calc(100% - 8px)',
            height: 'calc(100% - 8px)',
          },
        },

        '.profile-dropdown-animation-box': {
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          position: 'absolute',

          '&>div': {
            width: '100%',
            height: '100%',
            transform: 'scale(3)',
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

          '.wallet-amount': {
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.2,
            display: 'block',
          },

          '.MuiButton-icon': {
            img: {
              width: `${theme.spacing(1)} !important`,
              height: `${theme.spacing(1)} !important`,
            },
          },

          'svg, img': {
            width: theme.spacing(1),
            height: theme.spacing(1),
            transition: '200ms all ease-in-out',
          },
        },

        '.mobile-wallet-btn': {
          borderTopLeftRadius: `${theme.spacing(0)} !important`,
          borderBottomLeftRadius: `${theme.spacing(0)} !important`,
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    height: theme.layoutComponent.headerHeightSmall,
    paddingLeft: theme.layoutComponent.sideNavBarWidth,

    '.header-wrap': {
      padding: theme.spacing(0.5, 0.875),
    },

    '&.sidenavbar-open': {
      paddingLeft: theme.layoutComponent.sideNavBarWidth,
    },

    '&.bet-slip-open': {
      paddingRight: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('md')]: {
    paddingLeft: theme.spacing(0),

    '.header-wrap': {
      gap: theme.spacing(0.5),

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
        '.wallet-dropdown-box': {
          display: 'flex',
          alignItems: 'center',

          '.base-btn': {
            paddingLeft: `${theme.spacing(0.5)} !important`,

            'svg, img': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
            },
          },

          '.wallet-dropdown-btn': {
            borderTopRightRadius: `${theme.spacing(0)} !important`,
            borderBottomRightRadius: `${theme.spacing(0)} !important`,
          },
        },
      },
    },

    '&.sidenavbar-open': {
      paddingLeft: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.header-wrap': {
      '.brand-logo-box': {
        maxWidth: theme.spacing(6),
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.header-wrap': {
      '.brand-logo-box': {
        maxWidth: theme.spacing(4),
      },

      '.header-wallet-wrap': {
        '.wallet-dropdown-box': {
          '.base-btn': {
            paddingRight: `${theme.spacing(0.625)} !important`,

            '.wallet-amount': {
              '&.text-ellipsis': {
                width: theme.spacing(5),
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              },
            },
          },
        },
      },
    },
  },
}));

const WelcomeBonusActivatedModalWrapper = styled(Box)(({ theme }) => ({
  '.welcome-bonus-activated-wrap': {
    '.welcome-bonus-activated-box': {
      '.banner-wrap': {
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
        margin: theme.spacing(0, 0, 1),

        '.banner-box': {
          width: 'auto',
          // maxWidth: theme.spacing(11.5),
          // aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          [theme.breakpoints.up('sm')]: {
            height: '9.125rem',
          },

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.75, 0),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.625),
          fontWeight: 600,
          lineHeight: 1.4,
          marginBottom: theme.spacing(0.5),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(1.25),
          },
        },

        '.para-text': {
          color: theme.palette.freshMint.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(1),
          },
        },
      },

      '.info-txt-box': {
        '& .info-text-para': {
          color: theme.palette.regentGray.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },
      },

      '.terms-box': {
        width: '100%',
        overflowY: 'auto',
      },

      '.label-text': {
        color: theme.palette.regentGray.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'left',
      },

      '.list-text-wrap': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.75),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.25),
        marginTop: theme.spacing(1.25),
        marginBottom: theme.spacing(0.875),

        '.list-text-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(0.75),
          '&:first-child': {
            marginBottom: theme.spacing(0.375),
          },
          '.label-text': {
            fontWeight: 500,
          },

          '.detail-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
            textAlign: 'right',
          },
          '& .info-text': {
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            '& svg': {
              width: theme.spacing(0.875),
              minWidth: theme.spacing(0.875),
              height: theme.spacing(0.875),
            },
          },
        },
      },

      '.btn-box': {
        width: '100%',
        margin: `${theme.spacing(0.875)} auto ${theme.spacing(0.5)} `,
      },

      '.currency-select-box': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        // backgroundColor: `rgba(${theme.palette.tertiary.mainOpacity}, 0.50)`,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.5, 1),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.2),
        marginTop: theme.spacing(0.65),
        marginBottom: theme.spacing(0.25),
        alignItems: 'center',

        '.label-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.1,
          display: 'block',
          // marginBottom: theme.spacing(0.5),
        },

        '.MuiFormControl-root': {
          width: '100%',
          '.MuiRadioGroup-row': {
            justifyContent: 'center',
            gap: theme.spacing(2),

            '.MuiFormControlLabel-root': {
              '.MuiRadio-root': {
                svg: {
                  width: theme.spacing(1),
                  height: theme.spacing(1),
                  fill: theme.palette.coolGrey.main,
                },

                '&.Mui-checked': {
                  svg: {
                    fill: theme.palette.primary.main,
                  },
                },
              },

              '.MuiFormControlLabel-label': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.775),
                fontWeight: 500,
                lineHeight: 1.4,
              },
            },
          },
        },
      },

      '.bottom-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

        '.link-text': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textDecoration: 'underline',
          textAlign: 'center',
          cursor: 'pointer',
        },
      },

      '.info-text': {
        color: theme.palette.regentGray.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'center',
        gap: theme.spacing(0.5),

        svg: {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
          fill: theme.palette.regentGray.main,
          marginTop: theme.spacing(0.063),
        },
      },

      '.key-rules-box': {
        '.label-text': {
          fontWeight: 500,
        },
        '.key-rules-content': {
          marginTop: theme.spacing(0.75),
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme.spacing(0.5),

          [theme.breakpoints.down('sm')]: {
            gridTemplateColumns: 'repeat(1, 1fr)',
          },

          '.keyrules-items-wrap': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
          },

          '.key-rules-items': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            lineHeight: 1.4,
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            svg: {
              width: theme.spacing(1),
              minWidth: theme.spacing(1),
              height: theme.spacing(1),
              fill: theme.palette.white.main,
              marginTop: theme.spacing(0.063),
            },
          },
          '.total-balance-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            [theme.breakpoints.up('sm')]: {
              justifyContent: 'end',
            },

            '.total-bal-title': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              '& strong': {
                color: theme.palette.freshMint.main,
              },
              '.total-title': {
                display: 'block',
              },
              '.regent-text': {
                color: theme.palette.regentGray.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 500,
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.welcome-bonus-activated-wrap': {
      '.welcome-bonus-activated-box': {
        '.banner-wrap': {
          '.banner-box': {
            maxWidth: theme.spacing(6),
          },
        },
      },
    },
  },
}));

const CombineModalWrapper = styled(Box)(({ theme }) => ({
  '.combine-modal-wrap': {
    '.combine-modal-box': {
      '.combine-modal-banner-wrap': {
        width: '100%',
        // backgroundImage: 'url("../../../public/assets/images/stock-images/welcome-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.75),
        // aspectRatio: '504/165',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // padding: theme.spacing(1.25),
        margin: theme.spacing(0, 0, 0.5),

        '.banner-box': {
          width: 'auto',
          // maxWidth: theme.spacing(11.5),
          // aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          [theme.breakpoints.up('sm')]: {
            height: '6rem',
          },

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.5, 0),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.313),
          fontWeight: 600,
          lineHeight: 1.4,
          marginBottom: theme.spacing(0.25),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(1),
          },
        },

        '.para-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1),
          fontWeight: 500,
          lineHeight: 1.4,
          [theme.breakpoints.down('sm')]: {
            fontSize: theme.spacing(0.75),
          },

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(1),
          },
        },
      },

      '.info-txt-box': {
        '& .info-text-para': {
          color: theme.palette.regentGray.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },
      },

      '.terms-box': {
        width: '100%',
        overflowY: 'auto',
      },

      '.label-text': {
        color: theme.palette.Gallery.mainOpacity500,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'left',
      },

      '.list-text-wrap': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.875),
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        flexDirection: 'column',
        gap: theme.spacing(0.875),
        marginTop: theme.spacing(1.25),
        marginBottom: theme.spacing(0.625),
        [theme.breakpoints.down('sm')]: {
          gridTemplateColumns: 'repeat(1,1fr)',
        },

        '.list-text-box': {
          width: '100%',
          display: 'flex',
          // justifyContent: 'center',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.625),
          borderLeft: '1px solid',
          borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.10)`,
          paddingLeft: theme.spacing(0.875),
          [theme.breakpoints.down('sm')]: {
            paddingLeft: theme.spacing(0),
            borderLeft: 0,
            paddingTop: theme.spacing(0.875),
            borderTop: '1px solid',
            borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.10)`,
            '&:first-child': {
              paddingTop: theme.spacing(0),
              borderTop: 0,
            },
          },

          '&:first-child': {
            marginBottom: theme.spacing(0.375),
            borderLeft: 0,
            paddingLeft: 0,
            [theme.breakpoints.down('sm')]: {
              marginBottom: 0,
            },
          },

          '.detail-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            lineHeight: 1.4,
            textAlign: 'left',

            '.amount-wrappers': {
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(0.375),
              fontSize: theme.spacing(0.875),
              '& strong': {
                color: theme.palette.freshMint.main,
              },
            },
            '.d-block': {
              display: 'block',
              marginTop: theme.spacing(0.25),
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
            },
            '.max-bet-text': {
              display: 'block',
              marginBottom: theme.spacing(0.25),
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
            },
          },
          '& .info-text': {
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            '& svg': {
              width: theme.spacing(0.875),
              minWidth: theme.spacing(0.875),
              height: theme.spacing(0.875),
            },
            [theme.breakpoints.down('sm')]: {
              fontSize: theme.spacing(0.75),
            },
          },
        },
      },

      '.btn-box': {
        width: '100%',
        margin: `${theme.spacing(0.875)} auto ${theme.spacing(0.5)} `,
      },
      '.currency-select-box': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        // backgroundColor: `rgba(${theme.palette.tertiary.mainOpacity}, 0.50)`,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.5, 1),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.2),
        marginTop: theme.spacing(0.65),
        marginBottom: theme.spacing(0.25),
        alignItems: 'center',

        '.label-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.1,
          display: 'block',
          // marginBottom: theme.spacing(0.5),
        },

        '.MuiFormControl-root': {
          width: '100%',
          '.MuiRadioGroup-row': {
            justifyContent: 'center',
            gap: theme.spacing(2),

            '.MuiFormControlLabel-root': {
              '.MuiRadio-root': {
                svg: {
                  width: theme.spacing(1),
                  height: theme.spacing(1),
                  fill: theme.palette.coolGrey.main,
                },

                '&.Mui-checked': {
                  svg: {
                    fill: theme.palette.primary.main,
                  },
                },
              },

              '.MuiFormControlLabel-label': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.775),
                fontWeight: 500,
                lineHeight: 1.4,
              },
            },
          },
        },
      },

      '.bottom-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

        '.link-text': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textDecoration: 'underline',
          textAlign: 'center',
          cursor: 'pointer',
        },
      },

      '.info-text': {
        color: theme.palette.Gallery.mainOpacity500,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
        svg: {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
          fill: theme.palette.regentGray.main,
          marginTop: theme.spacing(0.063),
        },
        [theme.breakpoints.down('sm')]: {
          fontSize: theme.spacing(0.75),
        },
      },

      '.key-rules-box': {
        '.key-rules-content': {
          marginTop: theme.spacing(0.75),
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme.spacing(0.5),

          [theme.breakpoints.down('sm')]: {
            gridTemplateColumns: 'repeat(1, 1fr)',
          },

          '.keyrules-items-wrap': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
          },

          '.key-rules-items': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            lineHeight: 1.4,
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            svg: {
              width: theme.spacing(1),
              minWidth: theme.spacing(1),
              height: theme.spacing(1),
              fill: theme.palette.white.main,
              marginTop: theme.spacing(0.063),
            },
          },
          '.total-balance-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            [theme.breakpoints.up('sm')]: {
              justifyContent: 'end',
            },

            '.total-bal-title': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              '& strong': {
                color: theme.palette.freshMint.main,
              },
              '.total-title': {
                display: 'block',
              },
              '.regent-text': {
                color: theme.palette.regentGray.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 500,
              },
            },
          },
        },
      },

      '.bonus-balance-para': {
        margin: theme.spacing(1, 0, 1),
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        color: theme.palette.freshMint.main,
        textAlign: 'center',
      },

      '.combine-modal-accordion': {
        '.MuiAccordion-root ': {
          margin: theme.spacing(0.25, 0),
          border: '1px solid',
          borderColor: theme.palette.japaneseBlue.main,
          '.accordion-header ': {
            padding: theme.spacing(1, 1.5),
            backgroundColor: theme.palette.japaneseBlue.main,
            '.MuiAccordionSummary-expandIconWrapper ': {
              right: theme.spacing(1.5),
              svg: {
                fill: theme.palette.Gallery.mainOpacity500,
              },
            },
            '.MuiAccordionSummary-content': {
              '.title-text ': {
                fontSize: theme.spacing(1),
                [theme.breakpoints.down('sm')]: {
                  fontSize: theme.spacing(0.875),
                },
              },
            },
          },
        },
        '.MuiTypography-root.chip-label': {
          width: 'fit-content',
          minHeight: theme.spacing(1.25),
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.flatGold.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.2,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          padding: theme.spacing(0.25, 0.625),
          margin: theme.spacing(0, 0, 0, 0.375),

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

        '.banner-wrap': {
          width: '100%',
          backgroundImage: 'url("../../../public/assets/images/stock-images/free-spin-modal-bg-img.webp")',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: theme.spacing(0.75),
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexDirection: 'column',
          padding: theme.spacing(1),
          // margin: theme.spacing(1, 0),

          '.banner-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            textAlign: 'center',
            marginBottom: theme.spacing(0.75),

            span: {
              color: theme.palette.sunglow.main,
              fontSize: 'inherit',
              fontWeight: 500,
              lineHeight: 'inherit',
            },
          },

          '.game-card-box': {
            width: '100%',
            maxWidth: theme.spacing(9.625),

            '.game-card': {
              '@media (hover: hover) and (pointer: fine)': {
                '&:hover': {
                  transform: `translateY(${theme.spacing(0)})`,
                },
              },
            },
          },
        },

        '.wagering-list-text-wrap': {
          width: '100%',
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.25),
          padding: theme.spacing(0.75),
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.25),

          '.list-text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing(0.75),
            '&:first-child': {
              marginBottom: theme.spacing(0.375),
            },
            '.label-text': {
              color: theme.palette.regentGray.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              textAlign: 'left',
            },

            '.detail-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,
              textAlign: 'right',
            },
            '& .info-text': {
              color: theme.palette.regentGray.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
              lineHeight: 1.4,
              display: 'flex',
              gap: theme.spacing(0.5),
              '& svg': {
                width: theme.spacing(0.875),
                minWidth: theme.spacing(0.875),
                height: theme.spacing(0.875),
                fill: theme.palette.regentGray.main,
                marginTop: theme.spacing(0.063),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.combine-modal-wrap': {
      '.combine-modal-box': {
        '.combine-modal-banner-wrap': {
          '.banner-box': {
            // maxWidth: theme.spacing(6),
            height: '4rem',
          },
        },
      },
    },
  },
}));

const RefundedModalWrapper = styled(Box)(({ theme }) => ({
  '.refunded-modal-wrap': {
    '.refunded-modal-box': {
      '.refunded-modal-banner-wrap': {
        width: '100%',
        // backgroundImage: 'url("../../../public/assets/images/stock-images/welcome-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.75),
        // aspectRatio: '504/165',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // padding: theme.spacing(1.25),
        margin: theme.spacing(0, 0, 1.5),

        '.banner-box': {
          width: '100%',
          // maxWidth: theme.spacing(11.5),
          // aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          [theme.breakpoints.up('sm')]: {
            height: 'auto',
          },

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },

      '.refunded-modal-content': {
        [theme.breakpoints.up('md')]: {
          paddingInline: theme.spacing(2),
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.5, 0),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.625),
          fontWeight: 600,
          lineHeight: 1.2,
          marginBottom: theme.spacing(0.25),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(1),
          },
        },

        '.para-text': {
          color: theme.palette.regentGray.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          [theme.breakpoints.down('sm')]: {
            fontSize: theme.spacing(0.75),
          },

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(1),
          },
        },
      },

      '.info-txt-box': {
        '& .info-text-para': {
          color: theme.palette.regentGray.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },
      },

      '.terms-box': {
        width: '100%',
        overflowY: 'auto',
      },

      '.label-text': {
        color: theme.palette.regentGray.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'left',
      },

      '.list-text-wrap': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.875),
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        flexDirection: 'column',
        gap: theme.spacing(0.875),
        marginTop: theme.spacing(1.25),
        marginBottom: theme.spacing(0.625),
        [theme.breakpoints.down('sm')]: {
          gridTemplateColumns: 'repeat(1,1fr)',
        },
      },

      '.list-text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        // borderLeft: '1px solid',
        // borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.10)`,
        // paddingLeft: theme.spacing(0.875),
        [theme.breakpoints.down('sm')]: {
          paddingLeft: theme.spacing(0),
          borderLeft: 0,
          paddingTop: theme.spacing(0.875),
          borderTop: '1px solid',
          borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.10)`,
          '&:first-child': {
            paddingTop: theme.spacing(0),
            borderTop: 0,
          },
        },

        '&:first-child': {
          marginBottom: theme.spacing(0.375),
          borderLeft: 0,
          paddingLeft: 0,
          [theme.breakpoints.down('sm')]: {
            marginBottom: 0,
          },
        },

        '.detail-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          lineHeight: 1.4,
          textAlign: 'left',

          '.amount-wrappers': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.375),
            fontSize: theme.spacing(0.875),
            '& strong': {
              color: theme.palette.freshMint.main,
            },
          },
          '.d-block': {
            display: 'block',
            marginTop: theme.spacing(0.25),
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
          },
          '.max-bet-text': {
            display: 'block',
            marginBottom: theme.spacing(0.25),
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
          },
        },
        '& .info-text': {
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          color: theme.palette.regentGray.main,
          '& svg': {
            width: theme.spacing(0.875),
            minWidth: theme.spacing(0.875),
            height: theme.spacing(0.875),
            marginRight: theme.spacing(0.5),
          },
          [theme.breakpoints.down('sm')]: {
            fontSize: theme.spacing(0.75),
          },
        },
      },

      '.btn-box': {
        width: '100%',
        margin: `${theme.spacing(0.75)} auto ${theme.spacing(1.25)} `,
      },

      '.bottom-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

        '.link-text': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textDecoration: 'underline',
          textAlign: 'center',
          cursor: 'pointer',
        },
      },

      '.info-text': {
        color: theme.palette.regentGray.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
        svg: {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
          fill: theme.palette.regentGray.main,
          marginTop: theme.spacing(0.063),
          position: 'relative',
          top: theme.spacing(0.125),
        },
        [theme.breakpoints.down('sm')]: {
          fontSize: theme.spacing(0.75),
        },
      },

      '.key-rules-box': {
        '.key-rules-content': {
          marginTop: theme.spacing(0.75),
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme.spacing(0.5),

          [theme.breakpoints.down('sm')]: {
            gridTemplateColumns: 'repeat(1, 1fr)',
          },

          '.keyrules-items-wrap': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
          },

          '.key-rules-items': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            lineHeight: 1.4,
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            svg: {
              width: theme.spacing(1),
              minWidth: theme.spacing(1),
              height: theme.spacing(1),
              fill: theme.palette.white.main,
              marginTop: theme.spacing(0.063),
            },
          },
          '.total-balance-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            [theme.breakpoints.up('sm')]: {
              justifyContent: 'end',
            },

            '.total-bal-title': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              '& strong': {
                color: theme.palette.freshMint.main,
              },
              '.total-title': {
                display: 'block',
              },
              '.regent-text': {
                color: theme.palette.regentGray.main,
                fontSize: theme.spacing(0.75),
                fontWeight: 500,
              },
            },
          },
        },
      },

      '.bonus-balance-para': {
        margin: theme.spacing(1, 0, 0.5),
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        color: theme.palette.freshMint.main,
        textAlign: 'center',
      },

      '.refunded-modal-accordion': {
        '.MuiAccordion-root ': {
          margin: theme.spacing(0.25, 0),
          border: '1px solid',
          borderColor: theme.palette.japaneseBlue.main,
          '.accordion-header ': {
            padding: theme.spacing(1, 1.5),
            backgroundColor: theme.palette.japaneseBlue.main,
            '.MuiAccordionSummary-expandIconWrapper ': {
              right: theme.spacing(1.5),
              svg: {
                fill: theme.palette.Gallery.mainOpacity500,
              },
            },
            '.MuiAccordionSummary-content': {
              '.title-text ': {
                fontSize: theme.spacing(1),
                [theme.breakpoints.down('sm')]: {
                  fontSize: theme.spacing(0.875),
                },
              },
            },
          },
        },
        '.MuiTypography-root.chip-label': {
          width: 'fit-content',
          minHeight: theme.spacing(1.25),
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.flatGold.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.2,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          padding: theme.spacing(0.25, 0.625),
          margin: theme.spacing(0, 0, 0, 0.375),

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

        '.banner-wrap': {
          width: '100%',
          backgroundImage: 'url("../../../public/assets/images/stock-images/free-spin-modal-bg-img.webp")',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: theme.spacing(0.75),
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexDirection: 'column',
          padding: theme.spacing(1),
          // margin: theme.spacing(1, 0),

          '.banner-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
            textAlign: 'center',
            marginBottom: theme.spacing(0.75),

            span: {
              color: theme.palette.sunglow.main,
              fontSize: 'inherit',
              fontWeight: 500,
              lineHeight: 'inherit',
            },
          },

          '.game-card-box': {
            width: '100%',
            maxWidth: theme.spacing(9.625),

            '.game-card': {
              '@media (hover: hover) and (pointer: fine)': {
                '&:hover': {
                  transform: `translateY(${theme.spacing(0)})`,
                },
              },
            },
          },
        },

        '.wagering-list-text-wrap': {
          width: '100%',
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.25),
          padding: theme.spacing(0.75),
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.25),

          '.list-text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing(0.75),
            '&:first-child': {
              marginBottom: theme.spacing(0.375),
            },
            '.label-text': {
              color: theme.palette.regentGray.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
              textAlign: 'left',
            },

            '.detail-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,
              textAlign: 'right',
            },
            '& .info-text': {
              color: theme.palette.regentGray.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 400,
              lineHeight: 1.4,
              display: 'flex',
              gap: theme.spacing(0.5),
              '& svg': {
                width: theme.spacing(0.875),
                minWidth: theme.spacing(0.875),
                height: theme.spacing(0.875),
                fill: theme.palette.regentGray.main,
                marginTop: theme.spacing(0.063),
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.refunded-modal-wrap': {
      '.refunded-modal-box': {
        '.refunded-modal-banner-wrap': {
          '.banner-box': {
            // maxWidth: theme.spacing(6),
            // height: '4rem',
          },
        },
      },
    },
  },
}));

const VipLevelUPModalWrapper = styled(Box)(({ theme }) => ({
  '.vip-levelup-modal-wrap': {
    '.vip-levelup-modal-box': {
      '.vip-levelup-modal-banner-wrap': {
        width: '100%',
        // backgroundImage: 'url("../../../public/assets/images/stock-images/welcome-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.75),
        // aspectRatio: '504/165',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // padding: theme.spacing(1.25),
        margin: theme.spacing(1.25, 0),

        '.vip-levelup-banner-box': {
          width: '100%',
          aspectRatio: '504/165',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: theme.spacing(1.125),
          gap: theme.spacing(0.5),
          img: {
            width: '100%',
            maxWidth: theme.spacing(6.625),
            height: 'auto',
            [theme.breakpoints.down('md')]: {
              maxWidth: theme.spacing(5.625),
            },
            [theme.breakpoints.down('sm')]: {
              maxWidth: theme.spacing(3.625),
            },
          },
          '.vip-reward-title': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.125),
            fontWeight: 500,
            lineHeight: 1.2,
            textAlign: 'center',
            [theme.breakpoints.down('md')]: {
              fontSize: theme.spacing(0.875),
            },
            '& .rewarding-text': {
              color: theme.palette.flatGold.main,
            },
          },
          '.vip-reward-status-title': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 700,
            lineHeight: 1.2,
            [theme.breakpoints.down('md')]: {
              fontSize: theme.spacing(0.875),
            },
          },
        },
      },
      '& .ranking-progress-card-wrapper': {
        maxWidth: '100% !important',
        '.body-box': {
          gap: theme.spacing(0.375),
          '.progress-text-box': {
            marginBottom: theme.spacing(0.75),
            '.chip-text': {
              backgroundColor: theme.palette.camouflageBlue.main,
              fontSize: theme.spacing(0.875),
              padding: theme.spacing(0.125, 0.625),
              textTransform: 'capitalize',
            },
            '.wagered-text span': {
              color: theme.palette.perfectGray.main,
            },
          },
          '.ranking-text-box': {
            '.MuiTypography-root img': {
              width: theme.spacing(1.75),
              height: theme.spacing(1.75),
            },
            '.text': {
              fontWeight: '400 !important',
              fontSize: theme.spacing(1),
              color: theme.palette.perfectGray.main,
            },
            '.ranking-text': {
              fontWeight: '400 !important',
              fontSize: theme.spacing(1),
              color: theme.palette.snow.main,
            },
          },
        },
      },
      '.vip-levelup-modal-content': {
        [theme.breakpoints.up('md')]: {
          paddingInline: theme.spacing(0),
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.5, 0),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.2,
          marginBottom: theme.spacing(0.25),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(1),
          },
        },

        '.para-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          [theme.breakpoints.down('sm')]: {
            fontSize: theme.spacing(0.75),
          },

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(1),
          },
        },
      },

      '.info-txt-box': {
        '& .info-text-para': {
          color: theme.palette.regentGray.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },
      },

      '.terms-box': {
        width: '100%',
        overflowY: 'auto',
      },

      '.label-text': {
        color: theme.palette.regentGray.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'left',
      },

      '.list-text-wrap': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.875),
        display: 'grid',
        gridTemplateColumns: 'repeat(3,1fr)',
        flexDirection: 'column',
        gap: theme.spacing(0.875),
        marginTop: theme.spacing(1.25),
        marginBottom: theme.spacing(0.625),
        [theme.breakpoints.down('sm')]: {
          gridTemplateColumns: 'repeat(1,1fr)',
        },
      },

      '.list-text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        // borderLeft: '1px solid',
        // borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.10)`,
        // paddingLeft: theme.spacing(0.875),
        [theme.breakpoints.down('sm')]: {
          paddingLeft: theme.spacing(0),
          borderLeft: 0,
          paddingTop: theme.spacing(0.875),
          borderTop: '1px solid',
          borderColor: `rgba(${theme.palette.white.mainOpacity}, 0.10)`,
          '&:first-child': {
            paddingTop: theme.spacing(0),
            borderTop: 0,
          },
        },

        '&:first-child': {
          marginBottom: theme.spacing(0.375),
          borderLeft: 0,
          paddingLeft: 0,
          [theme.breakpoints.down('sm')]: {
            marginBottom: 0,
          },
        },

        '.detail-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          lineHeight: 1.4,
          textAlign: 'left',

          '.amount-wrappers': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.375),
            fontSize: theme.spacing(0.875),
            '& strong': {
              color: theme.palette.freshMint.main,
            },
          },
          '.d-block': {
            display: 'block',
            marginTop: theme.spacing(0.25),
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
          },
          '.max-bet-text': {
            display: 'block',
            marginBottom: theme.spacing(0.25),
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
          },
        },
        '& .info-text': {
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          color: theme.palette.white.main,
          '& svg': {
            width: theme.spacing(0.875),
            minWidth: theme.spacing(0.875),
            height: theme.spacing(0.875),
            marginRight: theme.spacing(0.5),
          },
          [theme.breakpoints.down('sm')]: {
            fontSize: theme.spacing(0.75),
          },
        },
      },

      '.vip-levelup-btn-box': {
        width: '100%',
        margin: `${theme.spacing(0.75)} auto 0`,
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        [theme.breakpoints.down('sm')]: {
          gap: theme.spacing(0.5),
          button: {
            paddingInline: `${theme.spacing(0.5)} !important`,
            whiteSpace: 'nowrap',
            fontSize: theme.spacing(0.75),
          },
        },
      },

      '.bottom-text-box': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
        margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

        '.link-text': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          textDecoration: 'underline',
          textAlign: 'center',
          cursor: 'pointer',
        },
      },

      '.info-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        textAlign: 'center',
        svg: {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
          fill: theme.palette.regentGray.main,
          marginTop: theme.spacing(0.063),
          position: 'relative',
          top: theme.spacing(0.125),
        },
        [theme.breakpoints.down('sm')]: {
          fontSize: theme.spacing(0.75),
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-levelup-modal-wrap': {
      '.vip-levelup-modal-box': {
        '.vip-levelup-modal-banner-wrap': {
          '.vip-levelup-banner-box': {
            // maxWidth: theme.spacing(6),
            // height: '4rem',
          },
        },
      },
    },
  },
}));

const RaceWinnerModalWrapper = styled(Box)(({ theme }) => ({
  '.race-winner-wrap': {
    '.race-winner-box': {
      '.race-winner-banner-wrap': {
        width: '100%',
        backgroundImage: 'url("../../../public/assets/images/stock-images/welcome-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.25),
        // aspectRatio: '510/185',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // padding: theme.spacing(1.25),
        margin: theme.spacing(0, 0, 1),

        '.race-winner-banner-box': {
          width: 'auth',
          // maxWidth: theme.spacing(11.5),
          // aspectRatio: '1/1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          [theme.breakpoints.up('sm')]: {
            height: '11.563rem',
          },

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },

      '.rw-rw-title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.75, 0),

        '.rw-title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 700,
          lineHeight: 1.5,
          // marginBottom: theme.spacing(0.5),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(1),
          },
        },

        '.rw-para-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.5,

          '&.para-text-grey': {
            color: theme.palette.coolGrey.main,
          },

          '&:not(:last-child)': {
            marginBottom: theme.spacing(0.438),
          },
        },

        '.rw-place-text': {
          color: theme.palette.flatGold.main,
          fontSize: theme.spacing(1),
          fontWeight: 500,
          lineHeight: 1.4,

          marginBottom: theme.spacing(0.25),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(0.875),
          },
        },

        '.rw-info-text': {
          color: theme.palette.regentGray.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          lineHeight: 1.4,
        },
      },
    },

    '.terms-box': {
      width: '100%',
      overflowY: 'auto',
    },

    '.label-text': {
      color: theme.palette.regentGray.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
      textAlign: 'left',
    },

    '.rw-list-text-wrap': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.25),
      padding: theme.spacing(0.75),
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.25),
      marginTop: theme.spacing(1.25),
      marginBottom: theme.spacing(0.875),

      '.list-text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(0.75),
        '&:first-child': {
          marginBottom: theme.spacing(0.375),
        },

        '.detail-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'right',
        },
        '& .rw-info-text': {
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          '& svg': {
            width: theme.spacing(0.875),
            minWidth: theme.spacing(0.875),
            height: theme.spacing(0.875),
          },
        },
      },
    },

    '.btn-box': {
      width: '100%',
      margin: `${theme.spacing(0.875)} auto ${theme.spacing(0.5)} `,
    },

    '.bottom-text-box': {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'column',
      gap: theme.spacing(0.5),
      margin: `${theme.spacing(1)} auto ${theme.spacing(0)} `,

      '.link-text': {
        color: theme.palette.flatGold.main,
        fontSize: theme.spacing(1),
        fontWeight: 700,
        lineHeight: 1.4,
        // textDecoration: 'underline',
        textAlign: 'center',
        cursor: 'pointer',
      },
    },

    '.rw-info-text': {
      color: theme.palette.regentGray.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing(0.5),

      svg: {
        width: theme.spacing(1),
        minWidth: theme.spacing(1),
        height: theme.spacing(1),
        fill: theme.palette.regentGray.main,
        marginTop: theme.spacing(0.063),
      },
    },

    '.rw-key-rules-box': {
      backgroundColor: theme.palette.japaneseBlue.main,
      borderRadius: theme.spacing(0.25),
      padding: theme.spacing(0.75),
      '.key-rules-content': {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: theme.spacing(0.5),

        [theme.breakpoints.down('sm')]: {
          gridTemplateColumns: 'repeat(1, 1fr)',
        },

        '.keyrules-items-wrap': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.5),
        },

        '.key-rules-items': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          lineHeight: 1.4,
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.5),

          svg: {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            fill: theme.palette.white.main,
            marginTop: theme.spacing(0.063),
            flexShrink: 0,
          },
        },
        '.total-balance-box': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          [theme.breakpoints.up('sm')]: {
            justifyContent: 'end',
          },

          '.total-bal-title': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.5,
            '& strong': {
              color: theme.palette.freshMint.main,
            },
            '.total-title': {
              display: 'block',
            },
            '.regent-text': {
              color: theme.palette.regentGray.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
            },
          },
          svg: {
            flexShrink: 0,
          },
        },
      },
    },
  },
  [theme.breakpoints.down('sm')]: {
    '.race-winner-wrap': {
      '.race-winner-box': {
        '.race-winner-banner-wrap': {
          '.race-winner-banner-box': {
            // maxWidth: theme.spacing(6),
          },
        },
      },
    },
  },
}));

const BonusClaimModalWrapper = styled(Box)(({ theme }) => ({
  '.bonus-claim-wrap': {
    '.bonus-claim-box': {
      '.bonus-claim-banner-wrap': {
        width: '100%',
        backgroundImage: 'url("/assets/images/stock-images/welcome-modal-bg-img.webp")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: theme.spacing(0.75),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: theme.spacing(0, 0, 1.25),
        aspectRatio: '504 / 185',

        '.bonus-claim-banner-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          img: {
            width: '100%',
            maxWidth: theme.spacing(12),
            height: 'auto',
            objectFit: 'contain',
            [theme.breakpoints.down('md')]: {
              maxWidth: theme.spacing(6),
            },
          },
        },
      },
      '.currency-select-box': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        // backgroundColor: `rgba(${theme.palette.tertiary.mainOpacity}, 0.50)`,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.5, 1),
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.2),
        marginTop: theme.spacing(0.65),
        marginBottom: theme.spacing(0.25),
        alignItems: 'center',

        '.label-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.1,
          display: 'block',
          // marginBottom: theme.spacing(0.5),
        },

        '.MuiFormControl-root': {
          width: '100%',
          '.MuiRadioGroup-row': {
            justifyContent: 'center',
            gap: theme.spacing(2),

            '.MuiFormControlLabel-root': {
              '.MuiRadio-root': {
                svg: {
                  width: theme.spacing(1),
                  height: theme.spacing(1),
                  fill: theme.palette.coolGrey.main,
                },

                '&.Mui-checked': {
                  svg: {
                    fill: theme.palette.primary.main,
                  },
                },
              },

              '.MuiFormControlLabel-label': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.775),
                fontWeight: 500,
                lineHeight: 1.4,
              },
            },
          },
        },
      },

      '.title-text-box': {
        textAlign: 'center',
        margin: theme.spacing(0.75, 0, 1.5),
        [theme.breakpoints.down('md')]: {
          margin: theme.spacing(0.5, 0, 1),
        },
        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 700,
          lineHeight: 1.2,
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(1),
          },
        },
      },

      '.bonus-amount-box': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: theme.spacing(1),
        '.amount-item': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.625),
          '.label': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 600,
            [theme.breakpoints.down('md')]: {
              fontSize: theme.spacing(0.875),
            },
          },
          '.value-row': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            color: theme.palette.regentGray.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 400,
            '.value': {
              color: theme.palette.white.main,
              fontWeight: 600,
            },
          },
        },
      },

      '.rollover-requirement-box': {
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.675, 0.75),
        marginBottom: theme.spacing(0.875),
        '.rollover-title': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1),
          fontWeight: 600,
          marginBottom: theme.spacing(0.875),
          [theme.breakpoints.down('md')]: {
            fontSize: theme.spacing(0.875),
            marginBottom: theme.spacing(0.5),
          },
        },
        '.requirement-grid': {
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: theme.spacing(1.375),
          [theme.breakpoints.down('md')]: {
            gap: theme.spacing(1),
          },
          '.requirement-item': {
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: theme.spacing(0.625),
            borderLeft: `1px solid rgba(${theme.palette.white.mainOpacity}, 0.1)`,
            paddingLeft: theme.spacing(1.375),
            [theme.breakpoints.down('md')]: {
              paddingLeft: theme.spacing(1),
            },

            '&:first-of-type': {
              borderLeft: 'none',
              paddingLeft: 0,
            },
            '.item-label': {
              color: theme.palette.regentGray.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              [theme.breakpoints.down('md')]: {
                fontSize: theme.spacing(0.75),
              },
            },
            '.item-value': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 600,
            },
          },
        },
      },

      '.info-text-row': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing(0.5),
        color: theme.palette.regentGray.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        marginBottom: theme.spacing(0.875),
        svg: {
          width: theme.spacing(0.875),
          height: theme.spacing(0.875),
          fill: theme.palette.regentGray.main,
          flexShrink: 0,
        },
        [theme.breakpoints.down('md')]: {
          fontSize: theme.spacing(0.75),
        },
      },

      '.btn-box': {
        width: '100%',
        marginBottom: theme.spacing(0.75),
      },

      '.terms-link-box': {
        textAlign: 'center',
        '.terms-link': {
          color: theme.palette.primary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          textDecoration: 'underline',
          cursor: 'pointer',
        },
      },
    },
  },
}));

const PendingRolloverTooltipWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0.5),
  minWidth: theme.spacing(10),

  '.tooltip-title': {
    fontWeight: 600,
    marginBottom: theme.spacing(1),
    color: theme.palette.white.main,
    borderBottom: `1px solid rgba(255, 255, 255, 0.1)`,
    paddingBottom: theme.spacing(0.5),
    textAlign: 'left',
  },

  '.tooltip-loader': {
    color: theme.palette.white.main,
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
    display: 'block',
    marginLeft: 'auto',
    marginRight: 'auto',
  },

  '.tooltip-row': {
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(0.5),
  },

  '.tooltip-row-label': {
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: 'bold',
  },

  '.tooltip-row-value': {
    fontWeight: 'bold',
    color: theme.palette.secondary.main,
  },

  '.tooltip-empty': {
    color: 'rgba(255, 255, 255, 0.5)',
  },
}));

export {
  HeaderWrapper,
  WelcomeBonusActivatedModalWrapper,
  CombineModalWrapper,
  RefundedModalWrapper,
  VipLevelUPModalWrapper,
  RaceWinnerModalWrapper,
  BonusClaimModalWrapper,
  PendingRolloverTooltipWrapper,
};
