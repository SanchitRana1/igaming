import { Box, Card, styled } from '@mui/material';

const BetsCardWrapper = styled(Card)(({ theme }) => ({
  '&.bets-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    backgroundImage: 'none',
    borderRadius: theme.spacing(0.5, 0.5, 0, 0),
    filter: `drop-shadow(0 4px 4px 0 rgba(${theme.palette.black.mainOpacity}, 0.15))`,
    paddingBottom: theme.spacing(0.25),
    margin: theme.spacing(0),
    position: 'relative',
    transition: '200ms all ease-in-out',

    '&::after': {
      content: "''",
      width: '100%',
      height: theme.spacing(0.375),
      backgroundColor: theme.palette.cetaceanBlue.main,
      background: `radial-gradient(circle, transparent, transparent 50%, ${theme.palette.cetaceanBlue.main} 50%, ${theme.palette.cetaceanBlue.main} 100%) 3px 1px/.625rem .625rem repeat-x`,
      position: 'absolute',
      left: theme.spacing(0),
      bottom: theme.spacing(0),
      transition: '200ms all ease-in-out',
    },

    '.card-header': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderBottom: `1px solid ${theme.palette.metallicBlue.main}`,
      borderRadius: 'inherit',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(0.75),
      padding: theme.spacing(0.875, 1),

      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.4,
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
      },

      '.currency-name-box': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: theme.spacing(1.25),
        backgroundColor: theme.palette.secondary.light,
        borderRadius: theme.spacing(0.25),
        padding: theme.spacing(0.25, 0.5),

        '.currency-label': {
          color: theme.palette.oxfordBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 600,
          lineHeight: 1,
          textTransform: 'uppercase',
          animation: 'none',
        },
      },

      '.view-more-btn': {
        minHeight: 'unset !important',
        backgroundColor: 'transparent !important',
        color: `${theme.palette.secondary.main} !important`,
        fontSize: `${theme.spacing(0.75)} !important`,
        padding: '0.125rem 0.375rem !important',
      },
    },

    '.card-body': {
      width: '100%',
      backgroundColor: theme.palette.cetaceanBlue.main,
      padding: theme.spacing(1),

      '.cashout-match-about-box': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.125),
        marginBottom: theme.spacing(1),

        span: {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '.status-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: theme.spacing(0.5),

          '.live-label': {
            width: 'fit-content',
            minHeight: theme.spacing(1.25),
            backgroundColor: theme.palette.danger.light,
            borderRadius: theme.spacing(0.25),
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1,
            textAlign: 'center',
            whiteSpace: 'nowrap',
            padding: theme.spacing(0.25, 0.375),
            animation: 'liveLabelBlink 3000ms linear infinite',

            '@keyframes liveLabelBlink': {
              '0%, 100%': {
                backgroundColor: theme.palette.danger.light,
              },

              '33.333%': {
                backgroundColor: theme.palette.danger.main,
              },

              '66.666%': {
                backgroundColor: theme.palette.danger.dark,
              },
            },
          },

          '.score-status': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          },

          '.result-text': {
            marginLeft: 'auto',
          },
        },
      },
      '.bet-wrap': {
        '.icon': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.5), // space between img and text
          img: {
            width: theme.spacing(0.875), // set image size
            height: theme.spacing(0.875),
            objectFit: 'contain',
          },
        },
        '.heading-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        },
      },

      '.cashout-teams-name-wrap': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.5),
        marginTop: theme.spacing(1),

        '.cashout-teams-name-box': {
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.25),
          overflow: 'hidden',

          '.text-box': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.5),
            overflow: 'hidden',

            '.cashout-team-name': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: theme.spacing(0.25),
              overflow: 'hidden',
              position: 'relative',
            },

            '.cashout-arrow-icon': {
              width: theme.spacing(0.625),
              minWidth: theme.spacing(0.625),
              height: theme.spacing(0.625),
              fill: theme.palette.caribbeanGreen.main,
            },
          },
        },

        '.cashout-scores-wrap': {
          height: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: theme.spacing(0.25),
          margin: `${theme.spacing(0)} ${theme.spacing(0.5)} ${theme.spacing(0)} auto`,

          '.cashout-score-box': {
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.25),
            padding: theme.spacing(0, 0.25),

            '.score-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.4,

              '&.highlighted-score': {
                color: theme.palette.caribbeanGreen.main,
              },
            },
          },
        },
      },

      '.cashout-list-text-wrap': {
        borderTop: `2px dashed ${theme.palette.tertiary.main}`,
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.375),
        paddingTop: theme.spacing(1),
        marginTop: theme.spacing(1),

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

            '&.text-highlight': {
              color: theme.palette.secondary.main,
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

    '.card-footer': {
      width: '100%',
      backgroundColor: theme.palette.cetaceanBlue.main,
      padding: theme.spacing(0, 1),

      '.btn-box': {
        width: '100%',
        borderTop: `1px solid ${theme.palette.tertiary.main}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.5),
        padding: theme.spacing(0.875, 0),
      },
    },
  },
}));

const BetsModalDialogWrapper = styled(Box)(({ theme }) => ({
  '&.bets-modal-dialog': {
    '.text-wrap': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: theme.spacing(1.5),
      '.icon': {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(0.5), // space between img and text
        img: {
          width: theme.spacing(0.875), // set image size
          height: theme.spacing(0.875),
          objectFit: 'contain',
        },
      },

      '.text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.25),

        '.bet-type-text': {
          width: '100%',
          color: theme.palette.white.main,
          fontSize: theme.spacing(1),
          fontWeight: 600,
          lineHeight: 1.4,
        },

        '.date-time-text': {
          width: '100%',
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,

          span: {
            color: theme.palette.secondary.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.4,
          },
        },

        '.custom-input-field-box': {
          marginTop: theme.spacing(1),
          marginBottom: theme.spacing(0),

          '.MuiInputBase-root .MuiInputAdornment-root .MuiButtonBase-root.id-copied': {
            svg: {
              fill: `${theme.palette.success.light} !important`,
            },
          },
        },
      },
    },
    '.icon': {
      gap: theme.spacing(0.5),
    },
    '.btn-box': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      marginTop: theme.spacing(1),
    },
  },
}));

const MyBetsCardWrapper = styled(Card)(({ theme }) => ({
  '&.my-bets-card': {
    width: '100%',
    backgroundColor: theme.palette.cetaceanBlue.main,
    backgroundImage: 'none',
    borderRadius: theme.spacing(0.625),
    margin: theme.spacing(0),
    position: 'relative',
    transition: '200ms all ease-in-out',

    '.card-header': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.5),
      zIndex: 1,
      padding: theme.spacing(0.25, 0.25, 0.25, 1),
      position: 'relative',
      '.live-label': {
        width: 'fit-content',
        minHeight: theme.spacing(1.25),
        backgroundColor: theme.palette.danger.light,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        padding: theme.spacing(0.25, 0.375),
        animation: 'liveLabelBlink 3000ms linear infinite',
        '@keyframes liveLabelBlink': {
          '0%, 100%': {
            backgroundColor: theme.palette.danger.light,
          },
          '33.333%': {
            backgroundColor: theme.palette.danger.main,
          },
          '66.666%': {
            backgroundColor: theme.palette.danger.dark,
          },
        },
      },
      // '.currency-label': {
      //   backgroundColor: theme.palette.caribbeanGreen.main,
      //   color: theme.palette.oxfordBlue.main,
      //   animation: 'none',
      // },

      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 400,
        lineHeight: 1.4,
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
      },

      '.header-label': {
        width: 'fit-content',
        minHeight: theme.spacing(1.25),
        backgroundColor: theme.palette.secondary.light,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.oxfordBlue.main,
        fontSize: theme.spacing(0.75),
        fontWeight: 500,
        lineHeight: 1,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        padding: theme.spacing(0.25, 0.375),

        '&.lost-status': {
          backgroundColor: theme.palette.grey?.[500] || '#9e9e9e',
          color: theme.palette.oxfordBlue.main,
        },
      },

      '.view-more-btn': {
        marginLeft: 'auto',
      },
    },

    '.card-body': {
      width: '100%',
      marginTop: theme.spacing(-0.875),
      marginBottom: theme.spacing(-1),

      '.card-body-inner': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',

        '.card-body-content-wrap': {
          width: '100%',
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.625),
          padding: theme.spacing(1),
          position: 'relative',

          // Default: no dashed line
          '&::before': {
            display: 'none',
            content: '""',
            width: `calc(100% - ${theme.spacing(1.75)})`,
            height: '2px',
            backgroundColor: theme.palette.tertiary.main,
            border: `2px dashed ${theme.palette.cetaceanBlue.main}`,
            zIndex: '1',
            position: 'absolute',
            left: '50%',
            bottom: '-2px',
            transform: 'translateX(-50%)',
          },

          // Show dashed line only if not the last child
          '&:not(:last-child)::before': {
            display: 'block',
          },

          '.card-body-content-box': {
            width: '100%',
            backgroundColor: theme.palette.oxfordBlue.main,
            borderRadius: theme.spacing(0.625),
            padding: theme.spacing(0.875),
          },
        },
      },

      '.team-name-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        gap: theme.spacing(0.5),
        marginBottom: theme.spacing(0.5),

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
            fill: theme.palette.white.main,
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },

        '.team-name': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'left',
        },
      },

      '.date-time-text, .winner-text': {
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        marginBottom: theme.spacing(0.5),
      },

      '.winner-team-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        gap: theme.spacing(0.5),
        marginBottom: theme.spacing(0.5),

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
            fill: theme.palette.success.light,
          },

          img: {
            objectFit: 'contain',
            objectPosition: 'center',
            filter:
              'brightness(0) saturate(100%) invert(59%) sepia(30%) saturate(891%) hue-rotate(73deg) brightness(95%) contrast(83%)',
          },
        },

        '.winner-team-name': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'left',
        },

        '.winner-odds-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'right',
          marginLeft: 'auto',
        },
      },

      '.score-text': {
        width: 'fit-content',
        minHeight: theme.spacing(1.625),
        backgroundColor: theme.palette.tertiary.main,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        padding: theme.spacing(0.375, 0.375),
      },
    },

    '.card-footer': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      padding: theme.spacing(2, 1, 1),

      '.cashout-list-text-wrap': {
        borderTop: `2px dashed ${theme.palette.tertiary.main}`,
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.375),

        '.text-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.375),

          '.text-left': {
            color: theme.palette.white.main,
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

            '&.text-highlight': {
              color: theme.palette.secondary.main,
            },

            '&.odds-text': {
              color: theme.palette.primary.main,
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
}));

export { BetsCardWrapper, BetsModalDialogWrapper, MyBetsCardWrapper };
