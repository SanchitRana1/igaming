import { Box, styled } from '@mui/material';

const OpenBetsCardWrapper = styled(Box)(({ theme }) => ({
  '&.open-bets-card-wrapper': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.75),
    position: 'relative',
    transition: '200ms all ease-in-out',

    '.open-bets-card': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.5, 0.5, 0, 0),
      overflow: 'unset',
      filter: `drop-shadow(0 4px 4px 0 rgba(${theme.palette.black.mainOpacity}, 0.15))`,
      margin: theme.spacing(0),
      position: 'relative',
      transition: '200ms all ease-in-out',

      '&::after': {
        content: "''",
        width: '100%',
        height: theme.spacing(0.375),
        backgroundColor: theme.palette.tertiary.main,
        background: `radial-gradient(circle, transparent, transparent 50%, ${theme.palette.tertiary.main} 50%, ${theme.palette.tertiary.main} 100%) 3px 1px/.625rem .625rem repeat-x`,
        position: 'absolute',
        left: theme.spacing(0),
        bottom: theme.spacing(-0.25),
        transition: '200ms all ease-in-out',
      },

      '.card-header': {
        width: '100%',
        backgroundColor: theme.palette.metallicBlue.main,
        borderBottom: `1px solid ${theme.palette.darkElectricBlue.main}`,
        borderRadius: theme.spacing(0.5, 0.5, 0, 0),
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        padding: theme.spacing(0.5, 0.75),

        '.heading-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        },

        '.date-time-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          flexDirection: 'column',

          span: {
            color: theme.palette.vistaBlue.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.4,
          },
        },
      },

      '.card-body': {
        width: '100%',
        backgroundColor: theme.palette.tertiary.main,
        padding: theme.spacing(0.75),

        '.open-game-wrap': {
          width: `calc(100% + ${theme.spacing(1.5)})`,
          display: 'flex',
          flexDirection: 'column',
          margin: theme.spacing(-0.75),

          '.open-game-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
            padding: theme.spacing(0.75),

            '&:not(:last-child)': {
              borderBottom: `1px dashed ${theme.palette.vistaBlue.main}`,
              paddingBottom: theme.spacing(0.75),
            },

            '.team-odds-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: theme.spacing(0.375),

              '.team-name': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                textAlign: 'left',
              },

              '.team-odd-text-box': {
                backgroundColor: theme.palette.cetaceanBlue.main,
                borderRadius: theme.spacing(0.25),
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: theme.spacing(0.75),
                padding: theme.spacing(0.125, 0.5),

                span: {
                  width: '100%',
                  color: theme.palette.white.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 500,
                  lineHeight: 1,
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',

                  '&.odds-value-text': {
                    color: theme.palette.secondary.main,
                    fontWeight: 600,
                  },
                },
              },

              '.team-odd-text': {
                color: theme.palette.secondary.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                textAlign: 'right',
              },
            },

            '.game-info-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: theme.spacing(0.75),

              '.status-text': {
                width: 'fit-content',
                minHeight: theme.spacing(1.25),
                backgroundColor: theme.palette.primary.main,
                borderRadius: theme.spacing(1.25),
                fontSize: theme.spacing(0.625),
                fontWeight: 600,
                lineHeight: 1.2,
                textAlign: 'center',
                whiteSpace: 'nowrap',
                padding: theme.spacing(0.25, 0.5),
              },

              '.bet-id-box': {
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: theme.spacing(0.5),

                '.id-text': {
                  color: theme.palette.vistaBlue.main,
                  fontSize: theme.spacing(0.75),
                  fontWeight: 500,
                  lineHeight: 1.4,
                },

                '.copy-icon': {
                  width: theme.spacing(0.875),
                  height: theme.spacing(0.875),
                  fill: theme.palette.vistaBlue.main,
                  cursor: 'pointer',
                  transition: '200ms all ease-in-out',

                  '&:hover': {
                    color: theme.palette.secondary.main,
                  },
                },
              },
            },
          },
        },

        '.cashout-list-text-wrap': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.375),
          padding: theme.spacing(1.5, 0, 0.75),

          '.text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: theme.spacing(0.375),

            '.text-left': {
              color: theme.palette.vistaBlue.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.2,
              textAlign: 'left',
              display: 'block',
            },

            '.text-right': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.2,
              textAlign: 'right',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: theme.spacing(0.375),

              img: {
                width: theme.spacing(1),
                height: theme.spacing(1),
                objectFit: 'contain',
                objectPosition: 'center',
              },
            },
          },

          '.currency-name-box': {
            width: 'auto',
            color: theme.palette.warning.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1,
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
        },
      },
    },
  },
}));
// import { Box, styled } from '@mui/material';

const QuickBetWrapper = styled(Box)(({ theme }) => ({
  '&.quick-bet-wrapper': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1),
    padding: theme.spacing(0.75),
    backgroundColor: theme.palette.tertiary.main,
    transition: '200ms all ease-in-out',

    /* Info message */
    '.quick-bet-msg': {
      color: theme.palette.vistaBlue.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 500,
      lineHeight: 1.4,

      a: {
        color: theme.palette.secondary.main,
        fontWeight: 600,
        textDecoration: 'none',

        '&:hover': {
          textDecoration: 'underline',
        },
      },
    },

    /* Amount section */
    '.quick-bet-amount': {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(1),
    },

    /* Preset buttons */
    '.quick-amount-btn-wrapper': {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: theme.spacing(0.5),
    },

    '.quick-amount-btn': {
      minHeight: theme.spacing(2.25),
      backgroundColor: theme.palette.cetaceanBlue.main,
      color: theme.palette.white.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 600,
      borderRadius: theme.spacing(0.25),
      transition: '200ms all ease-in-out',

      '&:hover': {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.black.main,
      },

      '&.active': {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.black.main,
      },

      '&:disabled': {
        opacity: 0.5,
        cursor: 'not-allowed',
      },
    },

    /* Input + Apply button */
    '.applybet-textfield-wrapper': {
      display: 'flex',
      alignItems: 'flex-start',
      gap: theme.spacing(0.5),

      '.MuiTextField-root': {
        flex: 1,

        input: {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          padding: theme.spacing(0.75),
        },

        '.MuiOutlinedInput-root': {
          backgroundColor: theme.palette.cetaceanBlue.main,
          borderRadius: theme.spacing(0.25),

          fieldset: {
            borderColor: theme.palette.darkElectricBlue.main,
          },

          '&:hover fieldset': {
            borderColor: theme.palette.secondary.main,
          },

          '&.Mui-error fieldset': {
            borderColor: theme.palette.error.main,
          },
        },

        '.MuiFormHelperText-root': {
          marginLeft: 0,
          fontSize: theme.spacing(0.625),
        },
      },
    },

    /* Applied bet info */
    '.apply-bet-msg': {
      color: theme.palette.secondary.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 600,
      textAlign: 'center',
    },

    /* Turn off button */
    '.quick-bet-off-btn': {
      marginTop: theme.spacing(0.5),
      backgroundColor: 'transparent',
      color: theme.palette.error.main,
      fontSize: theme.spacing(0.75),
      fontWeight: 600,
      border: `1px solid ${theme.palette.error.main}`,
      borderRadius: theme.spacing(0.25),
      transition: '200ms all ease-in-out',

      '&:hover': {
        backgroundColor: theme.palette.error.main,
        color: theme.palette.white.main,
      },
    },
    '.icon-box': {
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
        fill: theme.palette.secondary.main,
      },

      img: {
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },
  },
}));

const SettingsContent = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),

  '.section': {
    backgroundColor: theme.palette.oxfordBlue.main,
    border: `1px solid ${theme.palette.policeBlue.main}`,
    borderRadius: theme.spacing(1),
    padding: theme.spacing(0.75),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
  },

  '.section-title': {
    color: theme.palette.white.main,
    fontSize: theme.spacing(1.05),
    fontWeight: 700,
    lineHeight: 1.4,
    padding: theme.spacing(0.5),
  },

  '.options-card': {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    backgroundColor: `rgba(${theme.palette.brightGray.mainOpacity}, 0.06)`,
    // border: `1px solid ${theme.palette.policeBlue.main}`,
    borderRadius: theme.spacing(0.75),
    padding: theme.spacing(0.5),
  },

  '.radio-option': {
    margin: 0,
    borderRadius: theme.spacing(0.5),
    // padding: theme.spacing(0.25, 0.75),

    '.MuiTypography-root': {
      color: theme.palette.white.main,
      fontSize: theme.spacing(1),
      fontWeight: 500,
    },
  },

  '.actions': {
    display: 'flex',
    justifyContent: 'flex-end',
    // paddingTop: theme.spacing(0.5),
    // width: '100%',
  },
}));

// export default QuickBetWrapper;

export { OpenBetsCardWrapper, QuickBetWrapper, SettingsContent };
