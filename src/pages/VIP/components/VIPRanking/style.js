import { Box, styled } from '@mui/material';

const VIPRankingWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(3.75)} auto`,

  '.vip-ranking-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.vip-ranking-wrap': {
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
          gridColumnEnd: '4',

          '.label-text': {
            width: 'fit-content',
            backgroundColor: theme.palette.caribbeanGreen.main,
            borderRadius: theme.spacing(0.375),
            color: theme.palette.cetaceanBlue.main,
            fontSize: theme.spacing(0.75),
            fontWeight: 500,
            lineHeight: 1.4,
            padding: theme.spacing(0.25, 0.5),
            marginBottom: theme.spacing(0.75),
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

        '.extra-content-box': {
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          flexDirection: 'column',
          gap: theme.spacing(1),
          gridColumnStart: '5',
          gridColumnEnd: '13',

          '.img-box': {
            '--img-box-width': theme.spacing(22),
            width: 'var(--img-box-width)',
            minWidth: 'var(--img-box-width)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: 'auto',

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

        '.label-text': {
          width: 'fit-content',
          backgroundColor: theme.palette.caribbeanGreen.main,
          borderRadius: theme.spacing(0.375),
          color: theme.palette.cetaceanBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
          padding: theme.spacing(0.25, 0.5),
          marginBottom: theme.spacing(0.75),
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
          '.label-text': {
            backgroundColor: theme.palette.freshman.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.freshman.main,
              },
            },
          },
        },
      },

      '.bronze-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.bronze.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.bronze.main,
              },
            },
          },
        },
      },

      '.silver-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.silver.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.silver.main,
              },
            },
          },
        },
      },

      '.gold-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.gold.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.gold.main,
              },
            },
          },
        },
      },

      '.platinum-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.platinum.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.platinum.main,
              },
            },
          },
        },
      },

      '.diamond-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.diamond.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.diamond.main,
              },
            },
          },
        },
      },

      '.sapphire-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.sapphire.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.sapphire.main,
              },
            },
          },
        },
      },

      '.obsidian-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.obsidian.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.obsidian.main,
              },
            },
          },
        },
      },

      '.ranger-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.ranger.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.ranger.main,
              },
            },
          },
        },
      },

      '.warrior-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.warrior.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.warrior.main,
              },
            },
          },
        },
      },

      '.royal-card': {
        '&, .list-text-box': {
          '.label-text': {
            backgroundColor: theme.palette.royal.main,
          },

          '.list-items': {
            '.list-text': {
              svg: {
                fill: theme.palette.royal.main,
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

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(2.5, 0)}`,

    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
        '.embla': {
          '--embla-slide-number': 'calc(100% / 3)',
          '--embla-slide-gap': theme.spacing(0.5),
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(2, 0)}`,

    '.vip-ranking-section': {
      '.vip-ranking-wrap': {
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
        '.embla': {
          '--embla-slide-number': 'calc(100% / 1.25)',
          '--embla-slide-gap': theme.spacing(0.25),
        },
      },
    },
  },
}));

export default VIPRankingWrapper;
