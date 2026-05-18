import { Box, styled } from '@mui/material';

const CasinoBetDetailsModalWrapper = styled(Box)(({ theme }) => ({
  '.bet-details-wrap': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1),

    '.bet-details-box': {
      '--game-card-width': theme.spacing(6),
      '--content-gap': theme.spacing(1),
      flexGrow: '1',
      display: 'flex',
      justifyContent: 'flex-start',
      gap: 'var(--content-gap)',
      overflow: 'hidden',

      '.game-card-box': {
        width: 'var(--game-card-width)',
        maxWidth: 'var(--game-card-width)',

        '.game-card': {
          '@media (hover: hover) and (pointer: fine)': {
            '&:hover': {
              transform: `translateY(${theme.spacing(0)})`,
            },
          },
        },
      },

      '.text-box': {
        width: 'calc(100% - var(--game-card-width) - var(--content-gap))',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.inner-text-box': {
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.25),

          '&:last-child': {
            marginTop: 'auto',
          },

          '.game-name-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1),
            fontWeight: 500,
            lineHeight: 1.4,
          },

          '.game-provider-text': {
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
          },

          '.bet-text, .bet-id-text': {
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: theme.spacing(0.25),
            marginTop: theme.spacing(0.25),

            '.date-time-text, .id-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
            },

            '.id-text': {
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(0.25),
              overflow: 'hidden',

              'span.MuiTypography-root': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 500,
                lineHeight: 1.4,
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              },

              '.icon-base-btn': {
                width: `${theme.spacing(1.5)} !important`,
                minWidth: `${theme.spacing(1.5)} !important`,
                height: `${theme.spacing(1.5)} !important`,
                padding: `${theme.spacing(0.25)} !important`,

                svg: {
                  width: `${theme.spacing(0.75)} !important`,
                  height: `${theme.spacing(0.75)} !important`,
                },
              },
            },
          },

          '.level-chip': {
            backgroundColor: theme.palette.indigoRainbow.main,
            borderRadius: theme.spacing(0.25),
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: theme.spacing(0.375),
            padding: theme.spacing(0.125, 0.375),
            '.hidden': {
              display: 'flex',
              gap: theme.spacing(0.375),
              color: theme.palette.coolGrey.main,
              fontStyle: 'italic',
            },

            img: {
              width: theme.spacing(1.125),
              height: theme.spacing(1.125),
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },

          '.level-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.1,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            'svg, img': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
            },

            svg: {
              fill: theme.palette.white.main,
            },

            img: {
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
        },
      },
    },

    '.btn-box': {
      display: 'flex',
      gap: theme.spacing(0.5),
    },
  },

  '.bet-details-statistics-box': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1),
    marginTop: theme.spacing(1.5),

    '.text-box': {
      flexGrow: '1',

      '&:not(:last-child)': {
        borderRight: `1px solid rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
      },

      '.label-text': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
        fontSize: theme.spacing(0.75),
        fontWeight: 400,
        lineHeight: 1.4,
        display: 'block',
        marginBottom: theme.spacing(0.25),
      },

      '.text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        'svg, img': {
          width: theme.spacing(1),
          height: theme.spacing(1),
        },

        svg: {
          fill: theme.palette.white.main,
        },

        img: {
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },
    },
  },

  '.bet-details-form-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: theme.spacing(1),
    marginTop: theme.spacing(1.5),

    '.custom-input-field-box': {
      width: '100%',
      marginBottom: theme.spacing(0),
    },
  },
}));

export default CasinoBetDetailsModalWrapper;
