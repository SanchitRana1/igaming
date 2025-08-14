import { Box, styled } from '@mui/material';

const AffiliateTabContentWrapper = styled(Box)(({ theme }) => ({
  '.link-share-wrap': {
    margin: theme.spacing(2.5, 0, 4),
    position: 'relative',

    '.link-share-box': {
      width: '100%',
      maxWidth: theme.spacing(33),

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
          maxHeight: theme.spacing(32.875),
          padding: theme.spacing(0, 2.5),

          '.bg-img-box': {
            height: '100%',
          },

          '.text-box': {
            padding: theme.spacing(3.75, 0, 3),

            '.list-text-wrap': {
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing(1.25),

              '.list-text-box': {
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: theme.spacing(0.5),

                '.step-text': {
                  color: theme.palette.secondary.main,
                  fontSize: theme.spacing(1.25),
                  fontWeight: 600,
                  lineHeight: 1.4,
                },

                '.para-text': {
                  color: theme.palette.coolGrey.main,
                  fontSize: theme.spacing(0.875),
                  fontWeight: 500,
                  lineHeight: 1.4,
                },
              },
            },
          },

          '.img-box': {
            maxWidth: theme.spacing(21.75),
            margin: 'auto',

            '.bg-circle': {
              width: '100%',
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
        },
      },
    },
  },

  '.affiliate-details-box, .faq-wrapper': {
    margin: theme.spacing(3.75, 0),
  },

  [theme.breakpoints.down('lg')]: {
    '.affiliate-details-box, .faq-wrapper': {
      margin: theme.spacing(2.5, 0),
    },
  },

  [theme.breakpoints.down('md')]: {
    '.affiliate-details-box, .faq-wrapper': {
      margin: theme.spacing(2, 0),
    },
  },

  [theme.breakpoints.down('sm')]: {},
}));

export default AffiliateTabContentWrapper;
