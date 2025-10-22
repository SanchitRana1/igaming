import { Box, styled } from '@mui/material';

const SportsbookOddsWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.containerWidth,
  margin: `${theme.spacing(0)} auto`,

  // ensure any heading button box inside this wrapper stays inline
  '.heading-btn-box': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: theme.spacing(0.5),
    flexWrap: 'nowrap',

    // make sure icon buttons don't expand and stay inline
    '.MuiButtonBase-root': {
      display: 'inline-flex',
      flex: '0 0 auto',
    },

    // dropdown and filter wrappers should be inline and compact
    '.custom-menu-dropdown-box, .popular-filter-box, .filter-box': {
      display: 'inline-flex',
      alignItems: 'center',
      flex: '0 0 auto',

      '.base-btn': {
        whiteSpace: 'nowrap',
      },
    },
  },

  '.tabs-wrapper': {
    width: '100%',
    margin: `${theme.spacing(1.75)} auto`,

    '.tabs-box': {
      '.MuiTabs-root': {
        width: 'fit-content',
      },
    },
  },

  '.sportsbook-odds-section': {
    '.sportsbook-odds-wrap': {
      '.sportsbook-odds-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.75),

        '.tournaments-accordion-box': {
          width: '100%',
          maxWidth: theme.layoutComponent.containerWidth,
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.75),
          margin: `${theme.spacing(1.75)} auto`,
        },

        // ensure heading controls (grid toggle + dropdown) sit side-by-side
        '.heading-wrap': {
          '.heading-btn-box': {
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            '.filter-box': {
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(0.5),
              flex: '0 0 auto',
            },

            '.custom-menu-dropdown-box, .popular-filter-box': {
              display: 'inline-flex',
              alignItems: 'center',
              flex: '0 0 auto',

              '.base-btn': {
                padding: `${theme.spacing(0.5, 0.75)} !important`,
                whiteSpace: 'nowrap',
              },
            },

            '.slider-btn-box': {
              flex: '0 0 auto',
            },
          },
        },

        '.MuiAccordion-root.accordion': {
          width: '100%',
          margin: theme.spacing(0),

          '.accordion-body': {
            padding: theme.spacing(0),
          },
        },

        '.sportsbook-odds-grid': {
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gridTemplateRows: 'auto auto auto',
          gap: theme.spacing(0.5),
          padding: theme.spacing(0.8),

          '.odds-match-about-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.125),
            gridColumn: 'span 4 / span 4',

            span: {
              color: theme.palette.vistaBlue.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.4,
            },

            '.status-box': {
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
            },
          },

          '.odds-teams-name-wrap': {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gridColumn: 'span 4 / span 4',
            gridRow: 'span 2 / span 2',
            gridColumnStart: '1',
            gridRowStart: '2',
            gap: theme.spacing(0.5),

            '.odds-teams-name-box': {
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              flexDirection: 'column',
              gap: theme.spacing(0.5),
              overflow: 'hidden',

              '.text-box': {
                width: '100%',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: theme.spacing(0.5),
                overflow: 'hidden',

                '.odds-team-name': {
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

                '.odds-arrow-icon': {
                  width: theme.spacing(0.625),
                  minWidth: theme.spacing(0.625),
                  height: theme.spacing(0.625),
                  fill: theme.palette.caribbeanGreen.main,
                },
              },
            },

            '.odds-scores-wrap': {
              height: '100%',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: theme.spacing(0.25),
              margin: `${theme.spacing(0)} ${theme.spacing(0.5)} ${theme.spacing(0)} auto`,

              '.odds-score-box': {
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                flexDirection: 'column',
                gap: theme.spacing(0.5),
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

            '.odds-options-box': {
              '.icon-default-btn': {
                '--default-btn-text': `${theme.palette.darkElectricBlue.main} !important`,
                width: `${theme.spacing(2)} !important`,
                minWidth: `${theme.spacing(2)} !important`,
                height: `${theme.spacing(2)} !important`,
                padding: `${theme.spacing(0.25)} !important`,

                'svg, img': {
                  width: `${theme.spacing(1)} !important`,
                  height: `${theme.spacing(1)} !important`,
                },

                '&:hover': {
                  '--default-btn-text': `${theme.palette.white.main} !important`,
                },
              },
            },
          },

          '.odds-market-name-box': {
            minHeight: theme.spacing(1.125),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gridColumn: 'span 7 / span 7',
            gridColumnStart: '5',
            gridRowStart: '1',
            gap: theme.spacing(0.5),
            overflow: 'hidden',

            '.odds-market-name': {
              color: theme.palette.vistaBlue.main,
              fontSize: theme.spacing(0.75),
              fontWeight: 500,
              lineHeight: 1.4,
              textAlign: 'center',
            },

            '.MuiDivider-root': {
              borderColor: theme.palette.darkElectricBlue.main,
              flexGrow: 1,
            },
          },

          '.odds-btn-box': {
            display: 'flex',
            alignItems: 'center',
            gridColumn: 'span 7 / span 7',
            gridRow: 'span 2 / span 2',
            gridColumnStart: '5',
            gridRowStart: '2',
            gap: theme.spacing(0.5),

            '.base-btn': {
              display: 'flex',
              justifyContent: 'flex-start !important',
              alignItems: 'flex-start !important',
              flexDirection: 'column !important',
              gap: theme.spacing(0.25),
              padding: `${theme.spacing(0.75)} !important`,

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

              '&.bet-place': {
                backgroundColor: `${theme.palette.primary.main} !important`,
              },

              '&.all-market-btn, &.locked-market-btn': {
                justifyContent: 'center !important',
                alignItems: 'center !important',
                flexDirection: 'row !important',
              },
            },
          },

          '.odds-markets-count-box': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gridRow: 'span 2 / span 2',
            gridColumnStart: '12',
            gridRowStart: '2',

            '.markets-count-btn': {
              minHeight: 'unset !important',
              padding: `${theme.spacing(0.125, 0.375)} !important`,
            },
          },

          '.three-view-wrap': {
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: 'auto',
            gap: theme.spacing(0.5),
            gridColumn: 'span 7 / span 7',
            gridRow: 'span 3 / span 3',
            gridColumnStart: '5',
            gridRowStart: '1',

            '.three-view-box': {
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing(0.5),

              '&.three-view-count-1': {
                gridColumn: 'span 4 / span 4',
              },

              '&.three-view-count-2': {
                gridColumn: 'span 4 / span 4',
                gridColumnStart: '5',
              },

              '&.three-view-count-3': {
                gridColumn: 'span 4 / span 4',
                gridColumnStart: '9',
              },

              '.odds-market-name-box': {
                gridColumn: 'span 4 / span 4',
                marginBottom: 'auto',
              },

              '.odds-btn-box': {
                height: '100%',
                flexDirection: 'column',
                gridColumn: 'span 4 / span 4',
                gridRow: 'span 2 / span 2',
                gridRowStart: '2',

                '.base-btn': {
                  height: '100%',
                  justifyContent: 'space-between !important',
                  alignItems: 'center !important',
                  flexDirection: 'row !important',
                  gap: theme.spacing(0.5),

                  '&.locked-market-btn': {
                    justifyContent: 'center !important',
                  },
                },
              },
            },
          },
        },

        '.parent-accordion-box': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.75),

          '.child-accordion-box': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.75),
            padding: theme.spacing(1, 0.5),

            '.MuiAccordion-root.accordion': {
              border: `1px solid ${theme.palette.indigoRainbow.main}`,

              '.accordion-header': {
                backgroundColor: theme.palette.indigoRainbow.main,
              },
            },
          },
        },

        '.load-more-btn-box': {
          borderTop: `1px solid ${theme.palette.policeBlue.main}`,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          flexDirection: 'row',
          gap: theme.spacing(1),
          padding: theme.spacing(1),
          margin: theme.spacing(0),

          '.display-text': {
            color: theme.palette.coolGrey.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.4,
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1.75)} auto`,
    },
  },

  [theme.breakpoints.down('md')]: {
    '.tabs-wrapper': {
      margin: `${theme.spacing(1)} auto`,
    },

    '.sportsbook-odds-section': {
      '.sportsbook-odds-wrap': {
        '.sportsbook-odds-box': {
          '.sportsbook-odds-grid': {
            gridTemplateRows: 'auto auto auto auto auto auto',

            '&:not(:last-child)': {
              borderBottom: `1px solid ${theme.palette.policeBlue.main}`,
            },

            '.odds-match-about-box': {
              gridColumn: 'span 11 / span 11',
            },

            '.odds-teams-name-wrap': {
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 2 / span 2',
              gridColumnStart: '1',
              gridRowStart: '2',
            },

            '.odds-market-name-box': {
              gridColumn: 'span 12 / span 12',
              gridColumnStart: '1',
              gridRowStart: '4',
            },

            '.odds-btn-box': {
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 2 / span 2',
              gridColumnStart: '1',
              gridRowStart: '5',
            },

            '.odds-markets-count-box': {
              gridColumnStart: '12',
              gridRowStart: '1',
              gridRowEnd: '2',
            },

            '.three-view-wrap': {
              gridTemplateRows: 'auto auto auto',
              gap: theme.spacing(1),
              gridColumn: 'span 12 / span 12',
              gridRow: 'span 2 / span 2',
              gridColumnStart: '1',
              gridRowStart: '4',
              gridRowEnd: '7',

              '.three-view-box': {
                '&.three-view-count-1': {
                  gridColumn: 'span 12 / span 12',
                },

                '&.three-view-count-2': {
                  gridColumn: 'span 12 / span 12',
                },

                '&.three-view-count-3': {
                  gridColumn: 'span 12 / span 12',
                },

                '.odds-btn-box': {
                  flexDirection: 'row',
                },
              },
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.sportsbook-odds-section': {
      '.sportsbook-odds-wrap': {
        '.sportsbook-odds-box': {
          '.sportsbook-odds-grid': {
            '.odds-btn-box': {
              gap: theme.spacing(0.25),
            },
          },
        },
      },
    },
  },
}));

export default SportsbookOddsWrapper;
