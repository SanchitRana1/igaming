import { Box, styled } from '@mui/material';

const RaceTableWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.vip-svg-img': {
    width: 'var(--rank-icon-width)',
    height: 'var(--rank-icon-width)',
    objectFit: 'contain',
    imageRendering: '-webkit-optimize-contrast',
    transform: 'none',
    backfaceVisibility: 'hidden',
    touchAction: 'manipulation',
  },

  '.currency-rank-box': {
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1.25),
    padding: theme.spacing(1.5, 2),

    '.label-text': {
      color: theme.palette.coolGrey.main,
      fontSize: theme.spacing(0.875),
      fontWeight: 500,
      lineHeight: 1.4,
    },

    '.rant-text-box': {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),

      '.rant-text-box-inner': {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        '.game-cell': {
          alignItems: 'center',
          gap: theme.spacing(1),

          '.img-box': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',

            img: {
              width: theme.spacing(2),
              height: theme.spacing(2),
              objectFit: 'contain',
            },

            svg: {
              width: theme.spacing(2),
              height: theme.spacing(2),
            },
          },
        },
        '.MuiTableContainer-root': {
          '.MuiTable-root': {
            '.MuiTableCell-root': {
              '.ranking-icon-box': {
                width: theme.spacing(2),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                'img, svg': {
                  width: 'auto !important',
                  height: theme.spacing(2),
                },
              },
            },
          },
        },
      },

      '.status-wrap': {
        width: '100%',
        maxWidth: theme.spacing(16.25),
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.5),
        padding: theme.spacing(1),

        '.status-box': {
          '.custom-input-field-box': {
            marginBottom: theme.spacing(0.75),
          },
        },

        '.para-text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1.2,
          textAlign: 'center',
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

  '.table-wrapper': {
    '--rank-icon-width': theme.spacing(2),

    '.MuiTableContainer-root': {
      '.MuiTable-root': {
        '.MuiTableCell-root': {
          '&.MuiTableCell-head': {
            '&:first-child': {
              width: 'var(--rank-icon-width)',
            },
          },

          '&.MuiTableCell-body': {
            '&:first-child': {
              '.MuiTypography-root': {
                width: 'var(--rank-icon-width)',
                height: 'var(--rank-icon-width)',

                '.rant-icon-box': {
                  width: 'inherit',
                  height: 'inherit',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',

                  'svg, img': {
                    width: 'inherit',
                    height: 'inherit',
                  },
                },
              },
            },
          },

          '.game-cell': {
            alignItems: 'center',
            gap: theme.spacing(0.5),
            '.img-box': {
              img: {
                width: 'var(--rank-icon-width)',
                height: 'var(--rank-icon-width)',
              },
            },
            // '.img-box': {
            //   backgroundColor: 'transparent',
            //   display: 'flex',
            //   alignItems: 'center',
            //   justifyContent: 'center',

            //   '& img, & svg, & object': {
            //     backgroundColor: 'transparent !important',
            //   },
            // },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: theme.spacing(2.5, 0),

    '.currency-rank-box': {
      gap: theme.spacing(1.25),
      padding: theme.spacing(1.25, 1.5),
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: theme.spacing(2, 0),
  },

  [theme.breakpoints.down('sm')]: {
    '.currency-rank-box': {
      padding: theme.spacing(1),
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.table-wrapper': {
      '--rank-icon-width': theme.spacing(1.25),

      '.MuiTableContainer-root': {
        '.MuiTable-root': {
          '.MuiTableCell-root': {
            '&.MuiTableCell-head': {
              '&:first-child': {
                width: 'var(--rank-icon-width)',
              },
            },

            '&.MuiTableCell-body': {
              '&:first-child': {
                '.MuiTypography-root': {
                  width: 'var(--rank-icon-width)',
                  height: 'var(--rank-icon-width)',

                  '.rant-icon-box': {
                    width: 'inherit',
                    height: 'inherit',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',

                    'svg, img': {
                      width: 'inherit',
                      height: 'inherit',
                    },
                  },
                },
              },
            },

            '.game-cell': {
              alignItems: 'center',

              '.img-box': {
                img: {
                  width: 'var(--rank-icon-width)',
                  height: 'var(--rank-icon-width)',
                },
              },

              '.MuiTypography-root': {
                width: theme.spacing(6.25),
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

export default RaceTableWrapper;
