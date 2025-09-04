import { Box, styled } from '@mui/material';

const AffiliateTabContentWrapper = styled(Box)(({ theme }) => ({
  '.link-share-wrap': {
    margin: theme.spacing(2.5, 0, 4),
    position: 'relative',

    '.link-share-box': {
      width: '100%',
      maxWidth: theme.spacing(33),
      zIndex: 1,
      position: 'relative',

      '.text-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(3),
          fontWeight: 700,
          lineHeight: 1.4,
        },

        '.para-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,

          '.link-text': {
            color: theme.palette.secondary.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
          },
        },
      },

      '.link-share-form-box': {
        width: '100%',
        display: 'flex',
        gap: theme.spacing(0.75),
        marginTop: theme.spacing(1),

        '.custom-input-field-box': {
          width: '100%',
          marginBottom: theme.spacing(0),
        },

        button: {
          whiteSpace: 'nowrap',
        },
      },
    },

    '.img-box': {
      width: '100%',
      maxWidth: theme.spacing(24.75),
      aspectRatio: '1/1',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      pointerEvents: 'none',
      filter: `drop-shadow(0px 4px 80px rgba(${theme.palette.secondary.mainOpacity}, 0.4))`,
      position: 'absolute',
      right: theme.spacing(3.75),
      bottom: theme.spacing(-2.5),

      img: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },
  },

  '.affiliate-steps-grid-box': {
    '--affiliate-steps-grid-number': 3,
    '--affiliate-steps-grid-gap': theme.spacing(2),
    display: 'grid',
    gridTemplateColumns: 'repeat(var(--affiliate-steps-grid-number), 1fr)',
    gap: 'var(--affiliate-steps-grid-gap)',
  },

  '.affiliate-step-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    borderBottom: `5px solid ${theme.palette.indigoRainbow.main}`,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing(1.25, 1.5),

    '.text-box': {
      width: '100%',
      borderLeft: `2px solid ${theme.palette.primary.main}`,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.25),
      paddingLeft: theme.spacing(0.75),

      '.affiliate-step-label-text': {
        color: theme.palette.coolGrey.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
      },

      '.affiliate-step-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1.125),
        fontWeight: 600,
        lineHeight: 1.4,
      },
    },

    '.icon-box': {
      width: theme.spacing(2.25),
      minWidth: theme.spacing(2.25),
      height: theme.spacing(2.25),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      svg: {
        width: '100%',
        height: '100%',
        fill: theme.palette.tertiary.main,
      },

      img: {
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },
  },

  '.landing-simple-banner-wrapper': {
    marginTop: theme.spacing(2),

    '.landing-simple-banner-section': {
      '.landing-simple-banner-wrap': {
        '.landing-simple-banner-box': {
          maxHeight: 'unset !important',
          padding: `${theme.spacing(0, 2.5)} !important`,

          '.bg-img-box': {
            height: '100% !important',
          },

          '.text-box': {
            padding: `${theme.spacing(3.75, 0, 3)} !important`,

            '.list-text-wrap': {
              width: '100% !important',
              display: 'flex !important',
              flexDirection: 'column !important',
              gap: `${theme.spacing(1.25)} !important`,

              '.list-text-box': {
                width: '100% !important',
                display: 'flex !important',
                flexDirection: 'column !important',
                gap: `${theme.spacing(0.5)} !important`,

                '.step-text': {
                  color: `${theme.palette.secondary.main} !important`,
                  fontSize: `${theme.spacing(1.25)} !important`,
                  fontWeight: '600 !important',
                  lineHeight: '1.4 !important',
                },

                '.para-text': {
                  color: `${theme.palette.coolGrey.main} !important`,
                  fontSize: `${theme.spacing(0.875)} !important`,
                  fontWeight: '500 !important',
                  lineHeight: '1.4 !important',
                },
              },
            },
          },

          '.img-box': {
            maxWidth: `${theme.spacing(21.75)} !important`,
            margin: 'auto !important',

            '.bg-circle': {
              width: '100% !important',
            },
          },
        },
      },
    },
  },

  '.affiliate-details-grid-box': {
    '--affiliate-details-grid-number': 2,
    '--affiliate-details-grid-gap': theme.spacing(1.75),
    display: 'grid',
    gridTemplateColumns: 'repeat(var(--affiliate-details-grid-number), 1fr)',
    gap: 'var(--affiliate-details-grid-gap)',
  },

  '.affiliate-details-box': {
    '.affiliate-details-card': {
      width: '100%',
      background: `linear-gradient(${theme.palette.oxfordBlue.main}, ${theme.palette.secondary.main})`,
      backgroundSize: '100% 500%',
      borderRadius: theme.spacing(0.75),
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      gap: theme.spacing(1.625),
      padding: theme.spacing(2, 2.5),

      '.img-box': {
        width: theme.spacing(5),
        minWidth: theme.spacing(5),
        height: theme.spacing(5),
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

      '.text-box': {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.625),

        '.title-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.375),
          fontWeight: 600,
          lineHeight: 1.4,
        },

        '.para-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '.input-text': {
          width: '100%',
          backgroundColor: theme.palette.cetaceanBlue.main,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.secondary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
          padding: theme.spacing(0.75),
          marginTop: 'auto',
        },

        button: {
          marginTop: 'auto',
        },
      },
    },
  },

  '.affiliate-details-box, .faq-wrapper': {
    margin: theme.spacing(3.75, 0),
  },

  '.affiliate-campaigns-box': {
    '.MuiAccordion-root': {
      '.accordion-header': {
        minHeight: theme.spacing(4),
        backgroundColor: theme.palette.oxfordBlue.main,

        '.text-box': {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: theme.spacing(1),

          '.user-text-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            '.username-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 600,
              lineHeight: 1.2,
            },

            '.link-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.2,
            },
          },

          '.commission-text-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            '.sub-label-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.2,
            },

            '.amount-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.2,
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(0.5),
            },

            img: {
              width: theme.spacing(1),
              minWidth: theme.spacing(1),
              height: theme.spacing(1),
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
        },
      },

      '.accordion-body': {
        '.campaigns-content-wrap': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: theme.spacing(1.25),
          padding: theme.spacing(0.625, 0.75),

          '.campaigns-content-box': {
            minWidth: `calc(100% / 3 - ${theme.spacing(1.25)})`,
            flexGrow: 1,

            '.text-box': {
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing(0.25),

              '.label-text': {
                color: theme.palette.coolGrey.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.4,
              },

              '.text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(1.125),
                fontWeight: 600,
                lineHeight: 1.4,
              },
            },

            '.custom-input-field-box': {
              marginBottom: theme.spacing(0),

              '.MuiFormControl-root.custom-text-field': {
                '.MuiInputBase-root.MuiInputBase-adornedEnd': {
                  '.MuiInputBase-input': {
                    paddingRight: theme.spacing(0.75),
                  },
                },
              },
            },
          },
        },
      },
    },
  },

  '.affiliate-earnings-claimed-grid-box': {
    '--affiliate-earnings-claimed-grid-number': 2,
    '--affiliate-earnings-claimed-grid-gap': theme.spacing(1),
    display: 'grid',
    gridTemplateColumns: 'repeat(var(--affiliate-earnings-claimed-grid-number), 1fr)',
    gap: 'var(--affiliate-earnings-claimed-grid-gap)',
    marginBottom: theme.spacing(1.25),
  },

  '.affiliate-earnings-claimed-card': {
    width: '100%',
    backgroundColor: theme.palette.oxfordBlue.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1.25, 1.5),

    '.text-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(1),

      '.icon-box': {
        width: theme.spacing(3.125),
        minWidth: theme.spacing(3.125),
        height: theme.spacing(3.125),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        svg: {
          width: '100%',
          height: '100%',
          fill: theme.palette.tertiary.main,
        },

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },

      '.inner-text-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.25),

        '.label-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '.text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.125),
          fontWeight: 600,
          lineHeight: 1.4,
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.link-share-wrap': {
      '.img-box': {
        right: theme.spacing(0),
      },
    },

    '.affiliate-steps-grid-box': {
      '--affiliate-steps-grid-gap': theme.spacing(1),
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.link-share-wrap': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      margin: theme.spacing(1, 0),

      '.link-share-box': {
        maxWidth: theme.spacing(28),
      },

      '.img-box': {
        maxWidth: theme.spacing(18),
        aspectRatio: 'unset',
        position: 'static',
        right: 'unset',
        bottom: 'unset',
      },
    },

    '.affiliate-steps-grid-box': {
      '--affiliate-steps-grid-gap': theme.spacing(0.75),
    },

    '.affiliate-step-card': {
      padding: theme.spacing(0.75, 1),

      '.text-box': {
        '.affiliate-step-label-text': {
          fontSize: theme.spacing(0.75),
        },

        '.affiliate-step-text': {
          fontSize: theme.spacing(1),
        },
      },
    },

    '.landing-simple-banner-wrapper': {
      '.landing-simple-banner-section': {
        '.landing-simple-banner-wrap': {
          '.landing-simple-banner-box': {
            padding: `${theme.spacing(0, 2)} !important`,

            '.text-box': {
              padding: `${theme.spacing(2, 0)} !important`,
            },
          },
        },
      },
    },

    '.affiliate-details-grid-box': {
      '--affiliate-details-grid-gap': theme.spacing(1),
    },

    '.affiliate-details-box': {
      '.affiliate-details-card': {
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(1),
        padding: theme.spacing(1.25),

        '.img-box': {
          width: theme.spacing(4),
          minWidth: theme.spacing(4),
          height: theme.spacing(4),
        },

        '.text-box': {
          alignItems: 'center',
          flexDirection: 'column',

          '.title-text': {
            fontSize: theme.spacing(1.25),
            textAlign: 'center',
          },

          '.para-text': {
            textAlign: 'center',
          },
        },
      },
    },

    '.affiliate-details-box, .faq-wrapper': {
      margin: theme.spacing(2.5, 0),
    },
  },

  [theme.breakpoints.down('md')]: {
    '.link-share-wrap': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      margin: theme.spacing(1, 0),

      '.link-share-box': {
        maxWidth: '100%',

        '.text-box': {
          gap: theme.spacing(0.5),

          '.title-text': {
            fontSize: theme.spacing(2),
          },
        },
      },

      '.img-box': {
        maxWidth: theme.spacing(12),
      },
    },

    '.affiliate-steps-grid-box': {
      '--affiliate-steps-grid-gap': theme.spacing(0.5),
    },

    '.landing-simple-banner-wrapper': {
      '.landing-simple-banner-section': {
        '.landing-simple-banner-wrap': {
          '.landing-simple-banner-box': {
            flexDirection: 'column-reverse !important',
            padding: `${theme.spacing(0, 1.5)} !important`,

            '.text-box': {
              maxWidth: '100% !important',
              padding: `${theme.spacing(2.5, 0)} !important`,

              '.title-text': {
                fontSize: `${theme.spacing(1.25)} !important`,
              },

              '.list-text-wrap': {
                gap: `${theme.spacing(0.75)} !important`,

                '.list-text-box': {
                  gap: `${theme.spacing(0.25)} !important`,

                  '.step-text': {
                    fontSize: `${theme.spacing(1)} !important`,
                  },
                },
              },
            },

            '.img-box': {
              maxWidth: '50% !important',
              paddingTop: `${theme.spacing(2.5)} !important`,
            },
          },
        },
      },
    },

    '.affiliate-details-box, .faq-wrapper': {
      margin: theme.spacing(2, 0),
    },

    '.affiliate-earnings-claimed-card': {
      flexDirection: 'column',

      button: {
        width: '100%',
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.link-share-wrap': {
      flexDirection: 'column-reverse',
      gap: theme.spacing(0),
      margin: theme.spacing(1, 0, 2),

      '.link-share-box': {
        '.text-box': {
          '.title-text': {
            fontSize: theme.spacing(1.25),
          },
        },
      },
    },

    '.affiliate-steps-grid-box': {
      '--affiliate-steps-grid-gap': theme.spacing(0.25),
    },

    '.affiliate-step-card': {
      '.text-box': {
        paddingLeft: theme.spacing(0.5),
      },

      '.icon-box': {
        width: theme.spacing(1.5),
        minWidth: theme.spacing(1.5),
        height: theme.spacing(1.5),
      },
    },

    '.landing-simple-banner-wrapper': {
      '.landing-simple-banner-section': {
        '.landing-simple-banner-wrap': {
          '.landing-simple-banner-box': {
            flexDirection: 'column-reverse !important',
            padding: `${theme.spacing(0, 1.5)} !important`,

            '.text-box': {
              padding: `${theme.spacing(2, 0)} !important`,

              '.title-text': {
                fontSize: `${theme.spacing(1.25)} !important`,
              },
            },

            '.img-box': {
              paddingTop: `${theme.spacing(2)} !important`,
            },
          },
        },
      },
    },

    '.affiliate-details-grid-box': {
      '--affiliate-details-grid-number': 1,
    },

    '.affiliate-campaigns-box': {
      '.MuiAccordion-root': {
        '.accordion-body': {
          '.campaigns-content-wrap': {
            gap: theme.spacing(1),
            padding: theme.spacing(0, 0.25),

            '.campaigns-content-box': {
              '.text-box': {
                '.text': {
                  fontSize: theme.spacing(1),
                },
              },
            },
          },
        },
      },
    },

    '.affiliate-earnings-claimed-grid-box': {
      '--affiliate-earnings-claimed-grid-number': 1,
    },

    '.affiliate-earnings-claimed-card': {
      flexDirection: 'row',
      padding: theme.spacing(1, 1.25),

      button: {
        width: 'fit-content',
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.affiliate-steps-grid-box': {
      '--affiliate-steps-grid-number': 1,
    },

    '.affiliate-earnings-claimed-card': {
      flexDirection: 'column',

      button: {
        width: '100%',
      },
    },
  },
}));

export default AffiliateTabContentWrapper;
