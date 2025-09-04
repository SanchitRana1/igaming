import { Box, styled } from '@mui/material';

const VIPRankingWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-ranking-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.vip-ranking-wrap': {
      '.ranking-tabs-box': {
        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              '.MuiButtonBase-root.MuiTab-root': {
                '.icon-box': {
                  width: theme.spacing(1.5),
                  height: theme.spacing(1.5),
                },
              },
            },
          },
        },
      },

      '.single-vip-card': {
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.5),
        flexGrow: 1,
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: theme.spacing(1),
        padding: theme.spacing(1.25),

        '.list-text-box': {
          gridColumnStart: '1',
          gridColumnEnd: '7',

          '.label-wrap': {
            width: 'fit-content',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.75),
            marginBottom: theme.spacing(0.75),
          },

          '.icon-box': {
            width: theme.spacing(2),
            height: theme.spacing(2),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            svg: {
              width: '100%',
              height: '100%',
              fill: theme.palette.caribbeanGreen.main,
            },
          },

          '.label-text': {
            width: 'fit-content',
            backgroundColor: theme.palette.caribbeanGreen.main,
            borderRadius: theme.spacing(0.375),
            color: theme.palette.cetaceanBlue.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.4,
            padding: theme.spacing(0.25, 0.5),
          },

          '.amount-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(1.75),
            fontWeight: 600,
            lineHeight: 1.4,
            marginBottom: theme.spacing(0.25),
          },

          '.para-text': {
            color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
            fontSize: theme.spacing(0.875),
            fontWeight: 400,
            lineHeight: 1.4,
          },

          '.list-items': {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: theme.spacing(0.5),
            marginTop: theme.spacing(0.75),

            '.list-text': {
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
                minWidth: theme.spacing(1.25),
                height: theme.spacing(1.25),
                fill: theme.palette.caribbeanGreen.main,
              },
            },
          },
        },

        '.extra-content-box': {
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme.spacing(1),
          gridColumnStart: '7',
          gridColumnEnd: '13',

          '.img-box': {
            '--img-box-width': '100%',
            width: '100%',
            maxWidth: 'var(--img-box-width)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gridColumnStart: '1',
            gridColumnEnd: '2',
            margin: 'auto',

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
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gridColumnStart: '2',
            gridColumnEnd: '3',

            '.title-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(1.75),
              fontWeight: 600,
              lineHeight: 1.4,
              marginBottom: theme.spacing(0.25),
            },

            '.subtitle-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
            },
          },
        },
      },

      '.vip-card-box': {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1.5),
      },

      '.ranking-icon-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        '.icon-box': {
          width: theme.spacing(3.5),
          minWidth: theme.spacing(3.5),
          height: theme.spacing(3.5),
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(3.5),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing(0.75),

          svg: {
            width: '100%',
            height: '100%',
            fill: theme.palette.caribbeanGreen.main,
          },
        },

        '.horizontal-line': {
          width: '100%',
          height: theme.spacing(0.375),
          backgroundColor: theme.palette.oxfordBlue.main,
          borderRadius: theme.spacing(0.375),
        },
      },

      '.vip-card': {
        width: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.5),
        flexGrow: 1,
        padding: theme.spacing(1.25),

        '.label-wrap': {
          width: 'fit-content',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.75),
          marginBottom: theme.spacing(0.75),
        },

        '.icon-box': {
          width: theme.spacing(2),
          height: theme.spacing(2),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          svg: {
            width: '100%',
            height: '100%',
            fill: theme.palette.caribbeanGreen.main,
          },
        },

        '.label-text': {
          width: 'fit-content',
          backgroundColor: theme.palette.caribbeanGreen.main,
          borderRadius: theme.spacing(0.375),
          color: theme.palette.cetaceanBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
          padding: theme.spacing(0.25, 0.5),
        },

        '.amount-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.75),
          fontWeight: 600,
          lineHeight: 1.4,
          marginBottom: theme.spacing(0.25),
        },

        '.para-text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },

        '.list-items': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.5),
          marginTop: theme.spacing(0.75),

          '.list-text': {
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
              minWidth: theme.spacing(1.25),
              height: theme.spacing(1.25),
              fill: theme.palette.caribbeanGreen.main,
            },
          },
        },
      },

      '.freshman-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.freshman.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.bronze-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.bronze.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.silver-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.silver.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.gold-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.gold.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.platinum-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.platinum.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.diamond-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.diamond.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.sapphire-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.sapphire.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.obsidian-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.obsidian.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.ranger-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.ranger.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.warrior-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.warrior.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.royal-card': {
        '&, .list-text-box': {
          '--rank-color': theme.palette.royal.main,

          '.icon-box': {
            svg: {
              fill: 'var(--rank-color)',
            },
          },

          '.label-text': {
            backgroundColor: 'var(--rank-color)',
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: 'var(--rank-color)',
              },
            },
          },
        },
      },

      '.embla': {
        '--embla-slide-number': 'calc(100% / 4)',
        '--embla-slide-gap': theme.spacing(0.5),
        width: '100%',
        borderRadius: theme.spacing(0.5),
        overflow: 'hidden',

        '.embla__viewport': {
          overflow: 'hidden',
          margin: `${theme.spacing(0)} calc(var(--embla-slide-gap) - var(--embla-slide-gap) - var(--embla-slide-gap))`,

          '.embla__container': {
            display: 'flex',

            '.embla__slide': {
              minWidth: '0',
              flex: '0 0 var(--embla-slide-number)',
              padding: '0 var(--embla-slide-gap)',
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
        '.single-vip-card': {
          '.list-text-box': {
            gridColumnStart: '1',
            gridColumnEnd: '8',
          },

          '.extra-content-box': {
            gridTemplateColumns: 'repeat(1, 1fr)',
            gridColumnStart: '8',

            '.img-box': {
              '--img-box-width': theme.spacing(17.5),
              gridColumnStart: '1',
              gridColumnEnd: '2',
              gridRowStart: '2',
              gridRowEnd: '3',
            },

            '.text-box': {
              gridColumnStart: '1',
              gridColumnEnd: '2',
              gridRowStart: '1',
              gridRowEnd: '2',
            },
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 3.5)',
          '--embla-slide-gap': theme.spacing(0.5),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
        '.embla': {
          '--embla-slide-number': 'calc(100% / 2.5)',
          '--embla-slide-gap': theme.spacing(0.5),
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
        '.single-vip-card': {
          '.list-text-box': {
            gridColumnStart: '1',
            gridColumnEnd: '13',
          },

          '.extra-content-box': {
            gridTemplateColumns: 'repeat(2, 1fr)',
            gridColumnStart: '1',
            gridColumnEnd: '13',

            '.img-box': {
              '--img-box-width': theme.spacing(17.5),
              gridColumnStart: '2',
              gridColumnEnd: '3',
              gridRowStart: '1',
              gridRowEnd: '2',
            },

            '.text-box': {
              gridColumnStart: '1',
              gridColumnEnd: '2',
              gridRowStart: '1',
              gridRowEnd: '2',
            },
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 2)',
          '--embla-slide-gap': theme.spacing(0.5),
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
        '.single-vip-card': {
          padding: theme.spacing(1),

          '.list-text-box': {
            '.icon-box': {
              width: theme.spacing(1.5),
              height: theme.spacing(1.5),
            },

            '.label-text': {
              borderRadius: theme.spacing(0.25),
              fontSize: theme.spacing(0.625),
              padding: theme.spacing(0.125, 0.25),
            },

            '.amount-text': {
              fontSize: theme.spacing(1.25),
            },

            '.para-text': {
              fontSize: theme.spacing(0.75),
            },

            '.list-items': {
              '.list-text': {
                fontSize: theme.spacing(0.75),

                svg: {
                  width: theme.spacing(1),
                  minWidth: theme.spacing(1),
                  height: theme.spacing(1),
                },
              },
            },
          },

          '.extra-content-box': {
            gridTemplateColumns: 'repeat(12, 1fr)',

            '.img-box': {
              gridColumnStart: '8',
              gridColumnEnd: '13',
            },

            '.text-box': {
              gridColumnStart: '1',
              gridColumnEnd: '8',

              '.title-text': {
                fontSize: theme.spacing(1.25),
              },

              '.subtitle-text': {
                fontSize: theme.spacing(0.75),
              },
            },
          },
        },

        '.vip-card': {
          padding: theme.spacing(1),

          '.icon-box': {
            width: theme.spacing(1.5),
            height: theme.spacing(1.5),
          },

          '.label-text': {
            borderRadius: theme.spacing(0.25),
            fontSize: theme.spacing(0.625),
            padding: theme.spacing(0.125, 0.25),
          },

          '.amount-text': {
            fontSize: theme.spacing(1.25),
          },

          '.para-text': {
            fontSize: theme.spacing(0.75),
          },

          '.list-items': {
            '.list-text': {
              fontSize: theme.spacing(0.75),

              svg: {
                width: theme.spacing(1),
                minWidth: theme.spacing(1),
                height: theme.spacing(1),
              },
            },
          },
        },

        '.embla': {
          '--embla-slide-number': 'calc(100% / 2)',
          '--embla-slide-gap': theme.spacing(0.25),
        },
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
        '.embla': {
          '--embla-slide-number': 'calc(100% / 1.25)',
          '--embla-slide-gap': theme.spacing(0.25),
        },
      },
    },
  },
}));

export default VIPRankingWrapper;
