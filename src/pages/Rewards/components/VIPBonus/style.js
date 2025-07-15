import { Box, styled } from '@mui/material';

const VIPBonusWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-bonus-section': {
    '.vip-bonus-wrap': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.vip-bonus-box': {
        '.vip-bonus-grid': {
          '--vip-bonus-grid-number': '2',
          '--vip-bonus-grid-gap': theme.spacing(2),
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(var(--vip-bonus-grid-number), 1fr)',
          gap: 'var(--vip-bonus-grid-gap)',
        },

        '.vip-bonus-card': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.75),
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(0.5),
          padding: theme.spacing(1),

          '.vip-bonus-card-body': {
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            gap: theme.spacing(1),

            '.img-box': {
              width: theme.spacing(7),
              minWidth: theme.spacing(7),
              height: theme.spacing(7),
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

            '.vip-progress-wrap': {
              width: '100%',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              flexDirection: 'column',
              marginBottom: theme.spacing(0.75),

              '.vip-progress-title-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(1.125),
                fontWeight: 600,
                lineHeight: 1.4,
                marginBottom: theme.spacing(0.125),
              },

              '.vip-progress-box': {
                width: '100%',
                backgroundColor: theme.palette.oxfordBlue.main,
                border: `1px solid ${theme.palette.indigoRainbow.main}`,
                borderRadius: theme.spacing(0.5),
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                flexDirection: 'column',
                gap: theme.spacing(0.375),
                padding: theme.spacing(0.75),

                '.MuiLinearProgress-root': {
                  width: '100%',
                  height: theme.spacing(0.5),
                  backgroundColor: theme.palette.indigoRainbow.main,
                  borderRadius: theme.spacing(0.5),

                  '.MuiLinearProgress-bar': {
                    backgroundColor: theme.palette.secondary.main,
                    borderRadius: 'inherit',
                  },
                },

                '.vip-progress-text': {
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: theme.spacing(0.75),

                  span: {
                    color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
                    fontSize: theme.spacing(0.875),
                    fontWeight: 400,
                    lineHeight: 1.4,
                  },
                },
              },
            },
          },

          '.btn-label-text': {
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: theme.spacing(0.75),
            marginTop: 'auto',

            span: {
              color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,

              '&:nth-child(2)': {
                color: theme.palette.white.main,
              },
            },
          },
        },

        '.vip-bonus-details-card': {
          backgroundColor: theme.palette.tertiary.main,
          borderRadius: theme.spacing(0.75),
          padding: theme.spacing(1),

          '.vip-bonus-details-card-body': {
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: theme.spacing(1),

            '.text-box': {
              width: '100%',

              '.heading-text': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(1.125),
                fontWeight: 600,
                lineHeight: 1.4,
                marginBottom: theme.spacing(1),
              },

              '.vip-bonus-grid': {
                '--vip-bonus-number': '1',
                '--vip-bonus-gap': theme.spacing(0.5),
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(var(--vip-bonus-number), 1fr)',
                gap: 'var(--vip-bonus-gap)',
              },

              '.vip-bonus-details-card-box': {
                borderRadius: theme.spacing(0.5),
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                gap: theme.spacing(0.75),

                '.img-box': {
                  width: theme.spacing(2.5),
                  minWidth: theme.spacing(2.5),
                  height: theme.spacing(2.5),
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

                  '.title-text': {
                    color: theme.palette.white.main,
                    fontSize: theme.spacing(0.875),
                    fontWeight: 400,
                    lineHeight: 1.4,
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    gap: theme.spacing(0.75),

                    svg: {
                      width: theme.spacing(1.25),
                      height: theme.spacing(1.25),
                      fill: theme.palette.caribbeanGreen.main,
                    },
                  },

                  '.para-text': {
                    color: theme.palette.coolGrey.main,
                    fontSize: theme.spacing(0.75),
                    fontWeight: 400,
                    lineHeight: 1.4,
                    fontStyle: 'italic',
                  },
                },
              },
            },

            '.img-box': {
              '--img-box-width': theme.spacing(18),
              width: 'var(--img-box-width)',
              minWidth: 'var(--img-box-width)',
              margin: `auto ${theme.spacing(0)}`,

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
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.vip-bonus-section': {
      '.vip-bonus-wrap': {
        '.vip-bonus-box': {},
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.vip-bonus-section': {
      '.vip-bonus-wrap': {
        '.vip-bonus-box': {},
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-bonus-section': {
      '.vip-bonus-wrap': {
        '.vip-bonus-box': {},
      },
    },
  },
}));

export default VIPBonusWrapper;
